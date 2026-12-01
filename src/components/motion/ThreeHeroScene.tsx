"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";

function EnergyCore({ animate }: { animate: boolean }) {
  const group = React.useRef<THREE.Group>(null);
  const core = React.useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!animate || !group.current || !core.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.12;
    core.current.rotation.x += delta * 0.16;
    core.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={group}>
      <Float speed={animate ? 1.15 : 0} rotationIntensity={animate ? 0.16 : 0} floatIntensity={animate ? 0.22 : 0}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.12, 1]} />
          <meshPhysicalMaterial color="#1d5fff" roughness={0.3} metalness={0.48} clearcoat={0.65} emissive="#3511a8" emissiveIntensity={0.35} />
        </mesh>
        <mesh scale={1.055}>
          <icosahedronGeometry args={[1.12, 1]} />
          <meshBasicMaterial color="#00d8f0" wireframe transparent opacity={0.28} />
        </mesh>
      </Float>
      {[1.65, 2.05, 2.48].map((radius, index) => (
        <mesh key={radius} rotation={[0.6 + index * 0.55, 0.2 + index * 0.7, index * 0.4]}>
          <torusGeometry args={[radius, 0.006 + index * 0.001, 6, 96]} />
          <meshBasicMaterial color={index === 1 ? "#ff465c" : index === 2 ? "#873bff" : "#00d8f0"} transparent opacity={0.68 - index * 0.12} />
        </mesh>
      ))}
      <pointLight color="#176bff" intensity={5} distance={7} />
      <pointLight color="#ff465c" intensity={2} distance={5} position={[2, -1, 1]} />
    </group>
  );
}

function SceneContents({ animate, mobile }: { animate: boolean; mobile: boolean }) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <Stars radius={30} depth={20} count={mobile ? 180 : 360} factor={mobile ? 1.5 : 1.8} saturation={0} fade speed={animate ? 0.2 : 0} />
      <EnergyCore animate={animate} />
    </>
  );
}

export default function ThreeHeroScene() {
  const [active, setActive] = React.useState(true);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [mobile, setMobile] = React.useState(false);
  const [webglAvailable, setWebglAvailable] = React.useState(true);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 650px), (pointer: coarse)");
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const updateMobile = () => setMobile(mobileQuery.matches);
    updateMotion();
    updateMobile();
    motionQuery.addEventListener("change", updateMotion);
    mobileQuery.addEventListener("change", updateMobile);

    let observer: IntersectionObserver | undefined;
    if (containerRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "100px" });
      observer.observe(containerRef.current);
    }

    try {
      const testCanvas = document.createElement("canvas");
      const context = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      setWebglAvailable(Boolean(context));
    } catch {
      setWebglAvailable(false);
    }

    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      mobileQuery.removeEventListener("change", updateMobile);
      observer?.disconnect();
    };
  }, []);

  const animate = active && !reducedMotion;
  if (!webglAvailable) {
    return <div className="three-hero-scene three-hero-static" aria-hidden="true"><span /></div>;
  }

  return (
    <div ref={containerRef} className="three-hero-scene" aria-hidden="true">
      <Canvas
        frameloop={animate ? "always" : "demand"}
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        dpr={mobile ? 1 : [1, 1.25]}
        gl={{ alpha: true, antialias: !mobile, powerPreference: "low-power" }}
      >
        <React.Suspense fallback={null}><SceneContents animate={animate} mobile={mobile} /></React.Suspense>
      </Canvas>
    </div>
  );
}
