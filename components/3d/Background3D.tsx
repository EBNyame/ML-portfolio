"use client";

import { Float, Sparkles, Stars } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ── Custom RGB Star Points ── */
function CustomStarPoints({ color, shift, opacity, size }: { color: string; shift: [number, number, number]; opacity: number; size: number }) {
  const ref = useRef<THREE.Points>(null);
  const count = 1500;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 120;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 120;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60 - 20;
    }
    return pos;
  }, []);

  useFrame((_s, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.015;
  });

  return (
    <points ref={ref} position={shift}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={size} color={color} transparent opacity={opacity} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function ChromaticStars() {
  return (
    <>
      <CustomStarPoints color="#ff3333" shift={[-0.15, 0.05, 0]} opacity={0.6} size={0.09} />
      <CustomStarPoints color="#3333ff" shift={[0.15, -0.05, 0]} opacity={0.6} size={0.09} />
      <CustomStarPoints color="#33ff33" shift={[0, 0, 0]} opacity={0.4} size={0.07} />
      <Stars radius={150} depth={60} count={4000} factor={4} saturation={0} fade speed={0.8} />
    </>
  );
}

/* ── Pulsing Side Ring ── */
function SideRing() {
  const groupRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x += 0.001;
      groupRef.current.rotation.y += 0.002;
    }
    if (glowRef.current) {
      const pulse = 0.08 + Math.sin(state.clock.elapsedTime * 1.5) * 0.06;
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = pulse;
    }
  });

  return (
    <group ref={groupRef} position={[14, 0, -8]} rotation={[0, -Math.PI / 6, Math.PI / 8]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[16, 16.2, 128]} />
        <meshBasicMaterial color="#2F3C7E" transparent opacity={0.7} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={glowRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[15.5, 16.7, 64]} />
        <meshBasicMaterial color="#5B6ABF" transparent opacity={0.1} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[15.9, 15.95, 128]} />
        <meshBasicMaterial color="#8B9AD8" transparent opacity={0.25} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

/* ── Shooting Star ── */
function ShootingStar({ delay = 0 }: { delay?: number }) {
  const ref = useRef<THREE.Group>(null);
  const trailRef = useRef<THREE.Mesh>(null);
  const [active, setActive] = useState(false);
  const timer = useRef(delay);

  const reset = () => {
    if (!ref.current) return;
    ref.current.position.set(30 + Math.random() * 20, 20 + Math.random() * 20, -15 - Math.random() * 15);
    ref.current.visible = true;
    setActive(true);
  };

  useFrame((_s, delta) => {
    if (!active) {
      timer.current -= delta;
      if (timer.current <= 0) {
        timer.current = 3 + Math.random() * 8;
        reset();
      }
      return;
    }
    if (ref.current) {
      const speed = 40;
      ref.current.position.x -= delta * speed;
      ref.current.position.y -= delta * speed * 0.6;
      if (trailRef.current) trailRef.current.scale.x = 1 + speed * delta * 2;
      if (ref.current.position.x < -40 || ref.current.position.y < -30) {
        ref.current.visible = false;
        setActive(false);
      }
    }
  });

  return (
    <group ref={ref} visible={false}>
      <mesh>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh ref={trailRef} position={[2, 1.2, 0]} rotation={[0, 0, Math.PI / 4 + 0.2]}>
        <boxGeometry args={[5, 0.04, 0.04]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.5} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

/* ── Jupiter-Style Planet ── */
function JupiterPlanet({ position, size, speed, tilt = 0.2 }: { position: [number, number, number]; size: number; speed: number; tilt?: number }) {
  const ref = useRef<THREE.Group>(null);

  // Generate deterministic band data
  const bands = useMemo(() => {
    const jupiterColors = ["#1a1a3e", "#2F3C7E", "#4a5999", "#1e2860", "#3d4a8a", "#252b5e", "#5B6ABF", "#151535"];
    const numBands = 6 + Math.floor(Math.random() * 3);
    return Array.from({ length: numBands }, (_, i) => ({
      color: jupiterColors[i % jupiterColors.length],
      yOffset: ((i / numBands) - 0.5) * size * 1.8,
      width: size * (0.06 + Math.random() * 0.1),
    }));
  }, [size]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 1.2;
      ref.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * speed * 0.7) * 0.4;
      ref.current.rotation.y += 0.004; // Self-rotation
    }
  });

  return (
    <group ref={ref} position={position} rotation={[tilt, 0, 0]}>
      {/* Planet body */}
      <mesh>
        <sphereGeometry args={[size, 32, 32]} />
        <meshBasicMaterial color="#12123a" />
      </mesh>
      {/* Atmospheric bands */}
      {bands.map((band, i) => {
        const bandRadius = Math.sqrt(Math.max(0.01, size * size - band.yOffset * band.yOffset));
        return (
          <mesh key={i} position={[0, band.yOffset, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[bandRadius - 0.01, bandRadius + band.width, 48]} />
            <meshBasicMaterial color={band.color} transparent opacity={0.6} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
      {/* Great Red Spot (small bright circle) */}
      <mesh position={[size * 0.6, size * 0.15, size * 0.6]}>
        <sphereGeometry args={[size * 0.15, 16, 16]} />
        <meshBasicMaterial color="#5B6ABF" transparent opacity={0.5} />
      </mesh>
      {/* Atmosphere glow */}
      <mesh>
        <sphereGeometry args={[size * 1.12, 32, 32]} />
        <meshBasicMaterial color="#2F3C7E" transparent opacity={0.06} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

/* ── Scroll Manager ── */
function ScrollCamera() {
  const { camera } = useThree();

  useFrame(() => {
    const scrollY = window.scrollY;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -scrollY * 0.015, 0.1);
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, -scrollY * 0.0003, 0.1);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 10 + scrollY * 0.002, 0.1);
  });
  return null;
}

/* ── Slow Scene Rotation ── */
function SceneRotator({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_s, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02;
  });

  return <group ref={ref}>{children}</group>;
}

/* ── Main Scene ── */
function Scene() {
  return (
    <>
      <ScrollCamera />

      <SceneRotator>
        <Float speed={3} rotationIntensity={0.8} floatIntensity={1.5}>
          <ChromaticStars />
        </Float>
      </SceneRotator>

      <Float speed={4} rotationIntensity={0.3} floatIntensity={2.5} floatingRange={[-1.5, 1.5]}>
        <SideRing />
      </Float>

      {/* Shooting stars */}
      <ShootingStar delay={0} />
      <ShootingStar delay={2} />
      <ShootingStar delay={4} />
      <ShootingStar delay={6} />
      <ShootingStar delay={8} />

      {/* Jupiter-like planets (6 total) */}
      <JupiterPlanet position={[-10, 6, -18]}  size={0.8} speed={1.0} tilt={0.3} />
      <JupiterPlanet position={[6, -9, -22]}   size={1.2} speed={0.7} tilt={-0.2} />
      <JupiterPlanet position={[-15, -4, -12]} size={0.5} speed={1.3} tilt={0.15} />
      <JupiterPlanet position={[12, 10, -28]}  size={0.9} speed={0.9} tilt={-0.1} />
      <JupiterPlanet position={[-6, 12, -25]}  size={0.6} speed={1.1} tilt={0.25} />
      <JupiterPlanet position={[20, -5, -30]}  size={1.0} speed={0.6} tilt={-0.3} />

      {/* Sparkles */}
      <Sparkles count={200} scale={40} size={8} speed={0.6} opacity={0.7} color="#4f46e5" />
      <Sparkles count={100} scale={25} size={4} speed={0.3} opacity={0.4} color="#8B9AD8" />

      {/* Silhouette planet */}
      <mesh position={[18, 0, -15]}>
        <sphereGeometry args={[8, 64, 64]} />
        <meshBasicMaterial color="#010208" />
      </mesh>
    </>
  );
}

export function Background3D() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-[#02040a]">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }} gl={{ alpha: false, antialias: true }} dpr={[1, 1.5]}>
        <color attach="background" args={["#02040a"]} />
        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0} floatIntensity={0.8}>
            <Scene />
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
}
