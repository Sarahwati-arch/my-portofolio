import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import Environment3D from './Environment3D';
import HeroGeometry from './HeroGeometry';
import FloatingParticles from './FloatingParticles';

export default function Scene({ mouse }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ pointerEvents: 'auto' }}
    >
      <Suspense fallback={null}>
        <Environment3D />
        <HeroGeometry mouse={mouse} />
        <FloatingParticles />
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
