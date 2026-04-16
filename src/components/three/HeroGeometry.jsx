import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// >>> REPLACE THIS SECTION WITH YOUR CUSTOM MODEL <<<
// To use a .glb/.gltf file:
// 1. Place your model in public/models/hero-shape.glb
// 2. Import: import { useGLTF } from '@react-three/drei';
// 3. Replace the <mesh> elements below with:
//    const { scene } = useGLTF('/models/hero-shape.glb');
//    return <primitive object={scene} />;
// 4. Run: npx gltf-pipeline for optimization if needed

export default function HeroGeometry({ mouse }) {
  const meshRef = useRef();
  const wireframeRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;

    // Smooth mouse parallax
    const targetX = mouse.x * 0.3;
    const targetY = mouse.y * 0.3;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      targetY,
      0.05
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetX + state.clock.elapsedTime * 0.15,
      0.05
    );

    // Scale pulse
    const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    meshRef.current.scale.setScalar(scale);

    // Sync wireframe
    if (wireframeRef.current) {
      wireframeRef.current.rotation.copy(meshRef.current.rotation);
      wireframeRef.current.scale.copy(meshRef.current.scale);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group>
        {/* Solid mesh */}
        <mesh ref={meshRef} castShadow>
          <icosahedronGeometry args={[1.5, 4]} />
          <MeshDistortMaterial
            color="#8B5CF6"
            roughness={0.15}
            metalness={0.8}
            distort={0.25}
            speed={2}
            envMapIntensity={1}
          />
        </mesh>

        {/* Wireframe overlay */}
        <mesh ref={wireframeRef}>
          <icosahedronGeometry args={[1.6, 4]} />
          <meshBasicMaterial
            color="#8B5CF6"
            wireframe
            transparent
            opacity={0.08}
          />
        </mesh>
      </group>
    </Float>
  );
}
