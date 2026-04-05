'use client';

import { useRef, useMemo } from 'react';
import { useFrame, extend, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Water } from 'three-stdlib';

extend({ Water });

export function Ocean() {
  const ref = useRef<any>(null);
  const gl = useThree((state) => state.gl);
  
  // High-quality water normals for realistic reflections
  const waterNormals = useMemo(
    () => new THREE.TextureLoader().load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/waternormals.jpg', (texture) => {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    }),
    []
  );

  const config = useMemo(
    () => ({
      textureWidth: 512,
      textureHeight: 512,
      waterNormals,
      sunDirection: new THREE.Vector3(1, 1, 1).normalize(),
      sunColor: 0xffffff,
      waterColor: 0x006994, // Classic deep ocean blue
      distortionScale: 3.7,
      fog: false,
      format: gl.outputColorSpace,
    }),
    [waterNormals, gl.outputColorSpace]
  );

  const geom = useMemo(() => new THREE.PlaneGeometry(10000, 10000), []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.material.uniforms.time.value += delta * 0.5;
    }
  });

  return (
    <water
      ref={ref}
      args={[geom, config]}
      rotation-x={-Math.PI / 2}
      position={[0, -0.5, 0]}
    />
  );
}
