import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box, Torus, MeshDistortMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

function PhoneModel() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <group ref={meshRef as React.RefObject<THREE.Group>}>
        {/* Phone body */}
        <Box args={[1.2, 2.4, 0.12]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#1a1a2e"
            metalness={0.9}
            roughness={0.1}
          />
        </Box>
        {/* Screen glow */}
        <Box args={[1.0, 2.1, 0.01]} position={[0, 0, 0.07]}>
          <meshStandardMaterial
            color="#6366f1"
            emissive="#6366f1"
            emissiveIntensity={0.8}
            metalness={0.1}
            roughness={0.2}
          />
        </Box>
        {/* Camera bump */}
        <Box args={[0.3, 0.3, 0.05]} position={[-0.3, 0.9, -0.08]}>
          <meshStandardMaterial color="#111" metalness={0.95} roughness={0.05} />
        </Box>
        <Sphere args={[0.08, 16, 16]} position={[-0.3, 0.9, -0.06]}>
          <meshStandardMaterial color="#000" metalness={1} roughness={0} />
        </Sphere>
        {/* Home indicator */}
        <Box args={[0.35, 0.025, 0.01]} position={[0, -0.95, 0.075]}>
          <meshStandardMaterial color="#fff" opacity={0.4} transparent />
        </Box>
      </group>
    </Float>
  );
}

function FloatingOrb({ position, color, size }: { position: [number, number, number], color: string, size: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.4;
      ref.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={2}>
      <Sphere ref={ref} args={[size, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.7}
          metalness={0.3}
          roughness={0.2}
        />
      </Sphere>
    </Float>
  );
}

function Ring({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.5;
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });
  return (
    <Float speed={1.5} floatIntensity={1}>
      <Torus ref={ref} args={[0.5, 0.05, 16, 100]} position={position}>
        <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
      </Torus>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={2} color="#6366f1" />
          <pointLight position={[-5, -3, 3]} intensity={1.5} color="#8b5cf6" />
          <pointLight position={[0, 5, 0]} intensity={1} color="#ffffff" />

          <PhoneModel />
          <FloatingOrb position={[-2.5, 1, -1]} color="#6366f1" size={0.35} />
          <FloatingOrb position={[2.8, -1, -0.5]} color="#8b5cf6" size={0.25} />
          <FloatingOrb position={[2.2, 2, -2]} color="#a78bfa" size={0.18} />
          <Ring position={[-2, -1.5, -1]} />
          <Ring position={[2.5, 1.5, -2]} />

          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
