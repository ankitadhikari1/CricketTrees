'use client';

import { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import { useSpring, animated } from '@react-spring/three';
import * as THREE from 'three';

interface IslandProps {
  dotBalls: number;
  totalBalls: number;
  name: string;
}

const trunkColor = new THREE.Color('#4d3a28');
const leafColors = [
  '#1b4332', // Forest Green
  '#2d6a4f', // Emerald
  '#40916c', // Mint
  '#52b788', // Sage
  '#74c69d'  // Light Green
].map(c => new THREE.Color(c));

export function Island({ dotBalls, totalBalls, name }: IslandProps) {
  // Tree count: 1:1 mapping, supporting up to 20k trees
  const treeCount = Math.min(dotBalls, 20000);
  
  // Aggressive linear scaling for clear visual differentiation
  // Smallest player (~6k dots) will have radius ~50, largest (~9k dots) will have radius ~80
  const radius = useMemo(() => 10 + (dotBalls / 80), [dotBalls]);
  
  // Height scales slightly with size to make larger islands feel more massive
  const heightFactor = useMemo(() => 0.8 + (dotBalls / 12000), [dotBalls]);
  
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const leafRef = useRef<THREE.InstancedMesh>(null);

  const treePositions = useMemo(() => {
    const data = [];
    for (let i = 0; i < treeCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.pow(Math.random(), 0.7) * (radius - 5);
      const x = Math.cos(angle) * dist;
      const z = Math.sin(angle) * dist;
      
      const terrainHeight = Math.cos((dist / radius) * Math.PI * 0.5) * (2.5 * heightFactor);
      const scale = 0.5 + Math.random() * 0.7; 
      
      data.push({ x, y: terrainHeight, z, scale });
    }
    return data;
  }, [treeCount, radius, heightFactor]);

  useEffect(() => {
    if (!trunkRef.current || !leafRef.current) return;

    const tempObject = new THREE.Object3D();

    treePositions.forEach((tree, i) => {
      tempObject.position.set(tree.x, tree.y + 0.5 * tree.scale, tree.z);
      tempObject.scale.set(tree.scale, tree.scale, tree.scale);
      tempObject.updateMatrix();
      trunkRef.current!.setMatrixAt(i, tempObject.matrix);
      trunkRef.current!.setColorAt(i, trunkColor);

      tempObject.position.set(tree.x, tree.y + 1.5 * tree.scale, tree.z);
      const leafScale = tree.scale * 2.2;
      tempObject.scale.set(leafScale, leafScale, leafScale);
      tempObject.updateMatrix();
      leafRef.current!.setMatrixAt(i, tempObject.matrix);
      leafRef.current!.setColorAt(i, leafColors[Math.floor(Math.random() * leafColors.length)]);
    });

    trunkRef.current.instanceMatrix.needsUpdate = true;
    leafRef.current.instanceMatrix.needsUpdate = true;
    if (trunkRef.current.instanceColor) trunkRef.current.instanceColor.needsUpdate = true;
    if (leafRef.current.instanceColor) leafRef.current.instanceColor.needsUpdate = true;
  }, [treePositions]);

  const islandRef = useRef<THREE.Group>(null);

  const { springScale, springY } = useSpring({
    from: { springScale: 0, springY: -10 },
    to: { springScale: 1, springY: 0 },
    config: { mass: 2, tension: 120, friction: 20 },
  });

  useFrame((state) => {
    if (islandRef.current) {
      islandRef.current.position.y = springY.get() + Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
      islandRef.current.rotation.y += 0.0015;
    }
  });

  return (
    <animated.group ref={islandRef} scale={springScale}>
      {/* Hand-sculpted Terrain Look */}
      {/* Main Island Body */}
      <mesh position={[0, -1, 0]} receiveShadow>
        <cylinderGeometry args={[radius, radius * 1.1, 3, 48]} />
        <meshStandardMaterial color="#5c4033" roughness={1} />
      </mesh>
      
      {/* Grassy Top Hill */}
      <mesh position={[0, 0.5, 0]} receiveShadow>
        <cylinderGeometry args={[radius * 0.95, radius, 1, 48]} />
        <meshStandardMaterial color="#2d6a4f" roughness={0.8} />
      </mesh>

      {/* Beach / Shoreline */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[radius * 1.05, radius * 1.05, 0.4, 48]} />
        <meshStandardMaterial color="#f4d35e" roughness={1} />
      </mesh>

      {/* Decorative Boulders around the edge */}
      {useMemo(() => {
        const rocks = [];
        for (let i = 0; i < 20; i++) {
          const angle = (i / 20) * Math.PI * 2 + Math.random();
          const dist = radius * 0.98 + Math.random() * 2;
          rocks.push(
            <mesh 
              key={i} 
              position={[Math.cos(angle) * dist, 0.2, Math.sin(angle) * dist]}
              rotation={[Math.random(), Math.random(), Math.random()]}
            >
              <dodecahedronGeometry args={[1.5 + Math.random() * 2, 0]} />
              <meshStandardMaterial color="#4a4e69" />
            </mesh>
          );
        }
        return rocks;
      }, [radius])}

      {/* Forest (Instanced for High Visibility) */}
      <instancedMesh ref={trunkRef} args={[undefined, undefined, treeCount]} castShadow>
        <cylinderGeometry args={[0.15, 0.25, 1, 6]} />
        <meshStandardMaterial />
      </instancedMesh>
      <instancedMesh ref={leafRef} args={[undefined, undefined, treeCount]} castShadow>
        <coneGeometry args={[0.8, 1.8, 6]} />
        <meshStandardMaterial />
      </instancedMesh>

      {/* Floating Badge Label */}
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
        <Text
          position={[0, 40 + radius * 0.5, 0]}
          fontSize={Math.max(4, radius * 0.2)}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.2}
          outlineColor="#1b4332"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
        >
          {name}
        </Text>
      </Float>
    </animated.group>
  );
}
