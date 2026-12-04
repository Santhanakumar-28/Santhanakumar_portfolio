import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const ParticleField: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null!);

  const particleCount = 800;

  const [positionBuffer, colorBuffer] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);

    const colorBlue = new THREE.Color('#6366f1');
    const colorPurple = new THREE.Color('#a855f7');
    const colorWhite = new THREE.Color('#ffffff');

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 35;

      const randomColor = Math.random();
      let chosenColor = colorWhite;
      if (randomColor < 0.4) chosenColor = colorBlue;
      else if (randomColor < 0.7) chosenColor = colorPurple;

      col[i * 3] = chosenColor.r;
      col[i * 3 + 1] = chosenColor.g;
      col[i * 3 + 2] = chosenColor.b;
    }

    return [pos, col];
  }, []);

  useFrame((_state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += delta * 0.02;
      pointsRef.current.rotation.y += delta * 0.03;
    }
  });

  // Build geometry imperatively to avoid R3F JSX bufferAttribute API quirks
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positionBuffer, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colorBuffer, 3));
    return geo;
  }, [positionBuffer, colorBuffer]);

  const material = useMemo(() => new THREE.PointsMaterial({
    size: 0.07,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
    depthWrite: false,
  }), []);

  return <points ref={pointsRef} geometry={geometry} material={material} />;
};
