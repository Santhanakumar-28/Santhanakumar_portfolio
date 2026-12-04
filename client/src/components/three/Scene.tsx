import React, { Suspense, Component, ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { ParticleField } from './ParticleField';
import { FloatingObjects } from './FloatingObjects';

class CanvasErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(err: Error) { console.warn('[Scene] WebGL Canvas error (non-fatal):', err.message); }
  render() {
    if (this.state.hasError) return null; // Silently degrade — UI still works
    return this.props.children;
  }
}

export const Scene: React.FC = () => {
  return (
    <CanvasErrorBoundary>
      <div className="fixed inset-0 pointer-events-none z-0">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 60 }}
          gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
          dpr={[1, 1.5]}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0); // Transparent background
          }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} color="#6366f1" />
          <pointLight position={[-10, -10, -5]} intensity={0.8} color="#a855f7" />

          <Suspense fallback={null}>
            <ParticleField />
            <FloatingObjects />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};
