"use client";

import { MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export function LiquidShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group dispose={null}>
      <mesh ref={meshRef} scale={2.8}>
        <icosahedronGeometry args={[1, 15]} />
        <MeshTransmissionMaterial
          backside
          backsideThickness={1}
          thickness={0.5}
          chromaticAberration={0.5} // Adds rainbow edges
          anisotropy={0.3}
          distortion={0.8} // Liquid effect
          distortionScale={0.5}
          temporalDistortion={0.2} // Movement of distortion
          ior={1.5} // Index of refraction for glass
          color="#ffffff"
          background={new THREE.Color("#000000")}
        />
      </mesh>
      
      {/* Internal "soul" or core to make the glass interesting */}
       <mesh scale={1.0}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial 
            color="#4f46e5" 
            emissive="#4338ca"
            emissiveIntensity={2}
            toneMapped={false}
        />
      </mesh>
    </group>
  );
}
