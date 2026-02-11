"use client";

import { Sphere, Stars } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export function Globe() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#4f46e5" />
      <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Sphere ref={meshRef} args={[2.5, 64, 64]}>
        <meshStandardMaterial
          color="#1e293b"
          wireframe
          transparent
          opacity={0.3}
          roughness={0.7}
          metalness={0.5}
        />
      </Sphere>
      {/* Abstract data points cloud */}
      <points>
        <sphereGeometry args={[2.8, 32, 32]} />
        <pointsMaterial color="#38bdf8" size={0.05} transparent opacity={0.6} sizeAttenuation />
      </points>
    </>
  );
}

export function ThreeDBackground() {
    return (
        <group>
            <Globe />
        </group>
    )
}
