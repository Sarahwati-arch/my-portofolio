import { Environment } from '@react-three/drei';
import { Bloom } from '@react-three/postprocessing';

export default function Environment3D() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#8B5CF6" />
      <pointLight position={[10, -5, 5]} intensity={0.3} color="#6366f1" />

      {/* Environment map */}
      <Environment preset="city" />

      {/* Post-processing */}
      <Bloom
        intensity={0.5}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
    </>
  );
}
