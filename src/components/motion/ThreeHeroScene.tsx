"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";

function EnergyCore() {
  const group = React.useRef<THREE.Group>(null);
  const core = React.useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!group.current || !core.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.12;
    core.current.rotation.x += delta * 0.16;
    core.current.rotation.y += delta * 0.22;
  });
  return (
    <group ref={group}>
      <Float speed={1.15} rotationIntensity={0.16} floatIntensity={0.22}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.12, 2]} />
          <meshPhysicalMaterial color="#1d5fff" roughness={0.22} metalness={0.58} transmission={0.12} thickness={0.8} clearcoat={1} emissive="#3511a8" emissiveIntensity={0.55} />
        </mesh>
        <mesh scale={1.055}>
          <icosahedronGeometry args={[1.12, 1]} />
          <meshBasicMaterial color="#00d8f0" wireframe transparent opacity={0.35} />
        </mesh>
      </Float>
      {[1.65, 2.05, 2.48].map((radius, index) => (
        <mesh key={radius} rotation={[0.6 + index * 0.55, 0.2 + index * 0.7, index * 0.4]}>
          <torusGeometry args={[radius, 0.006 + index * 0.001, 8, 180]} />
          <meshBasicMaterial color={index === 1 ? "#ff465c" : index === 2 ? "#873bff" : "#00d8f0"} transparent opacity={0.75 - index * 0.12} />
        </mesh>
      ))}
      <pointLight color="#176bff" intensity={12} distance={7} />
      <pointLight color="#ff465c" intensity={4} distance={5} position={[2, -1, 1]} />
    </group>
  );
}

function SceneContents() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <Stars radius={35} depth={24} count={650} factor={2.1} saturation={0} fade speed={0.35} />
      <EnergyCore />
    </>
  );
}

export default function ThreeHeroScene() {
  return (
    <div className="three-hero-scene" aria-label="Animated three-dimensional electric energy sculpture" role="img">
      <Canvas camera={{ position: [0, 0, 7.2], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
        <React.Suspense fallback={null}><SceneContents /></React.Suspense>
      </Canvas>
    </div>
  );
}
