import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

export const FloatingObjects: React.FC = () => {
  const torusRef = useRef<THREE.Mesh>(null!);
  const icosahedronRef = useRef<THREE.Mesh>(null!);
  const octahedronRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.3;
      torusRef.current.rotation.y += delta * 0.4;
    }
    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.x += delta * 0.2;
      icosahedronRef.current.rotation.z += delta * 0.3;
    }
    if (octahedronRef.current) {
      octahedronRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group>
      {/* 3D Glass Torus Knot */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2} position={[-6, 3, -4]}>
        <mesh ref={torusRef}>
          <torusKnotGeometry args={[1.2, 0.35, 64, 16]} />
          <MeshWobbleMaterial
            color="#6366f1"
            wireframe
            factor={0.4}
            speed={1.5}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* 3D Glass Icosahedron */}
      <Float speed={2.5} rotationIntensity={2} floatIntensity={1.8} position={[6, -2, -3]}>
        <mesh ref={icosahedronRef}>
          <icosahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial
            color="#a855f7"
            wireframe
            roughness={0.2}
            metalness={0.9}
            emissive="#4c1d95"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>

      {/* 3D Octahedron Crystal */}
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={2.5} position={[0, -5, -6]}>
        <mesh ref={octahedronRef}>
          <octahedronGeometry args={[1.8, 0]} />
          <meshStandardMaterial
            color="#06b6d4"
            wireframe
            roughness={0.1}
            metalness={0.7}
          />
        </mesh>
      </Float>
    </group>
  );
};
