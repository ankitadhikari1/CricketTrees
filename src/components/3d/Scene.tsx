'use client';

import { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sky, Stars, ContactShadows, PerspectiveCamera } from '@react-three/drei';
import { Island } from './Island';
import { Ocean } from './Ocean';
import { Player } from '@/utils/mockData';

interface SceneProps {
  players: Player[];
  comparisonMode?: boolean;
}

export function Scene({ players, comparisonMode = false }: SceneProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="w-full h-full min-h-[600px] relative transition-colors duration-1000 bg-sky-400">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 100, 200]} fov={50} />
        
        {/* Lights */}
        <ambientLight intensity={0.9} />
        <directionalLight
          position={[50, 100, 50]}
          intensity={3}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <pointLight position={[-50, 50, -50]} intensity={1.5} color="#fff" />

        {/* Environment */}
        <Sky sunPosition={[100, 20, 100]} turbidity={0.1} rayleigh={0.3} mieCoefficient={0.005} mieDirectionalG={0.8} />
        
        {/* Ocean */}
        <Ocean />

        {/* Players / Islands */}
        <Suspense fallback={null}>
          {!comparisonMode ? (
            players.slice(0, 1).map((player) => (
              <Island
                key={player.id}
                name={player.name}
                dotBalls={player.dotBalls}
                totalBalls={player.totalBalls}
              />
            ))
          ) : (
            <group>
              {players.slice(0, 2).map((player, index) => (
                <group key={player.id} position={[index === 0 ? -150 : 150, 0, 0]}>
                  <Island
                    name={player.name}
                    dotBalls={player.dotBalls}
                    totalBalls={player.totalBalls}
                  />
                </group>
              ))}
            </group>
          )}
        </Suspense>

        <OrbitControls
          makeDefault
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.2}
          minDistance={50}
          maxDistance={600}
        />
      </Canvas>
    </div>
  );
}
