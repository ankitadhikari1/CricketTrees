'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TreeProps {
  position: [number, number, number];
  scale: number;
}

export function Tree({ position, scale }: TreeProps) {
  const trunkColor = '#5d4037';
  const leavesColor = useMemo(() => {
    const shades = ['#2e7d32', '#388e3c', '#43a047', '#4caf50', '#66bb6a'];
    return shades[Math.floor(Math.random() * shades.length)];
  }, []);

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Trunk */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 1, 8]} />
        <meshStandardMaterial color={trunkColor} roughness={1} />
      </mesh>
      
      {/* Leaves */}
      <mesh position={[0, 1.2, 0]}>
        <coneGeometry args={[0.5, 1, 8]} />
        <meshStandardMaterial color={leavesColor} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.6, 0]}>
        <coneGeometry args={[0.4, 0.8, 8]} />
        <meshStandardMaterial color={leavesColor} roughness={0.8} />
      </mesh>
    </group>
  );
}
