"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const fragmentShader = `
uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 uv = vUv - 0.5;
  float aspect = 1.0;
  uv.x *= aspect;
  uv += uPointer * 0.045;
  float radius = length(uv);
  float angle = atan(uv.y, uv.x);
  float flow = noise(vec2(angle * 2.2 + uTime * 0.08, radius * 8.0 - uTime * 0.12 + uScroll * 2.0));
  float rings = sin(radius * 34.0 - uTime * 0.42 + flow * 2.2 + uScroll * 5.0);
  float rays = pow(max(0.0, sin(angle * 13.0 + flow * 2.0 + uTime * 0.06)), 12.0);
  float intensity = smoothstep(0.52, 0.02, radius) * (0.16 + 0.12 * rings + 0.18 * rays);
  vec3 blue = vec3(0.09, 0.42, 1.0);
  vec3 violet = vec3(0.53, 0.23, 1.0);
  vec3 pink = vec3(1.0, 0.27, 0.36);
  vec3 color = mix(blue, violet, smoothstep(-0.4, 0.5, sin(angle + uScroll)));
  color = mix(color, pink, rays * 0.42 + smoothstep(0.34, 0.02, radius) * 0.12);
  gl_FragColor = vec4(color, intensity);
}`;

function ShaderField({ animate, mobile, scrollRef }: { animate: boolean; mobile: boolean; scrollRef: React.MutableRefObject<number> }) {
  const material = React.useRef<THREE.ShaderMaterial>(null);
  const uniforms = React.useMemo(() => ({
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uPointer: { value: new THREE.Vector2() },
  }), []);

  useFrame((state, delta) => {
    if (!material.current) return;
    if (animate) uniforms.uTime.value += Math.min(delta, 0.04);
    uniforms.uScroll.value = THREE.MathUtils.damp(uniforms.uScroll.value, scrollRef.current, 3.5, Math.min(delta, 0.04));
    uniforms.uPointer.value.lerp(new THREE.Vector2(state.pointer.x, state.pointer.y), 0.035);
  });

  return (
    <mesh position={[0, 0, -2.8]} scale={mobile ? [5.2, 5.2, 1] : [6.5, 6.5, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function EnergyCore({ animate, scrollRef }: { animate: boolean; scrollRef: React.MutableRefObject<number> }) {
  const group = React.useRef<THREE.Group>(null);
  const core = React.useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!group.current || !core.current || !animate) return;
    const scroll = scrollRef.current;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.12 + scroll * 0.12;
    group.current.position.y = -scroll * 0.48;
    core.current.rotation.x += delta * 0.16;
    core.current.rotation.y += delta * 0.22;
    const targetScale = 1 - scroll * 0.12;
    core.current.scale.setScalar(THREE.MathUtils.damp(core.current.scale.x, targetScale, 3, delta));
  });
  return (
    <group ref={group}>
      <Float speed={animate ? 1.15 : 0} rotationIntensity={animate ? 0.16 : 0} floatIntensity={animate ? 0.22 : 0}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.12, 2]} />
          <meshPhysicalMaterial color="#1d5fff" roughness={0.28} metalness={0.52} clearcoat={0.8} emissive="#3511a8" emissiveIntensity={0.42} />
        </mesh>
        <mesh scale={1.055}>
          <icosahedronGeometry args={[1.12, 2]} />
          <meshBasicMaterial color="#ff465c" wireframe transparent opacity={0.2} />
        </mesh>
      </Float>
      {[1.65, 2.05, 2.48].map((radius, index) => (
        <mesh key={radius} rotation={[0.6 + index * 0.55, 0.2 + index * 0.7, index * 0.4]}>
          <torusGeometry args={[radius, 0.006 + index * 0.001, 6, 128]} />
          <meshBasicMaterial color={index === 1 ? "#ff465c" : index === 2 ? "#873bff" : "#176bff"} transparent opacity={0.7 - index * 0.12} />
        </mesh>
      ))}
      <pointLight color="#176bff" intensity={4} distance={7} />
      <pointLight color="#ff465c" intensity={1.7} distance={5} position={[2, -1, 1]} />
    </group>
  );
}

function SceneContents({ animate, mobile, scrollRef }: { animate: boolean; mobile: boolean; scrollRef: React.MutableRefObject<number> }) {
  return (
    <>
      <ambientLight intensity={0.72} />
      <ShaderField animate={animate} mobile={mobile} scrollRef={scrollRef} />
      <Stars radius={30} depth={20} count={mobile ? 120 : 280} factor={mobile ? 1.35 : 1.7} saturation={0} fade speed={animate ? 0.16 : 0} />
      <EnergyCore animate={animate} scrollRef={scrollRef} />
    </>
  );
}

class SceneErrorBoundary extends React.Component<{ children: React.ReactNode; fallback: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) { console.error("3D hero scene failed; showing static artwork.", error); }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function StaticScene() {
  return <div className="three-hero-scene three-hero-static" aria-hidden="true"><span /></div>;
}

export default function ThreeHeroScene() {
  const [active, setActive] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [mobile, setMobile] = React.useState(false);
  const [webglAvailable, setWebglAvailable] = React.useState<boolean | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollRef = React.useRef(0);

  React.useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 650px), (pointer: coarse)");
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const updateMobile = () => setMobile(mobileQuery.matches);
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = max > 0 ? window.scrollY / max : 0;
    };
    updateMotion();
    updateMobile();
    updateScroll();
    motionQuery.addEventListener("change", updateMotion);
    mobileQuery.addEventListener("change", updateMobile);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    let observer: IntersectionObserver | undefined;
    if (containerRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "120px" });
      observer.observe(containerRef.current);
    } else {
      setActive(true);
    }

    try {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2") || canvas.getContext("webgl");
      setWebglAvailable(Boolean(context));
      const lose = context?.getExtension("WEBGL_lose_context");
      lose?.loseContext();
    } catch {
      setWebglAvailable(false);
    }

    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      mobileQuery.removeEventListener("change", updateMobile);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      observer?.disconnect();
    };
  }, []);

  const animate = active && !reducedMotion;
  const fallback = <StaticScene />;
  if (webglAvailable === false) return fallback;
  if (webglAvailable === null) return <div ref={containerRef} className="three-hero-scene three-hero-static" aria-hidden="true"><span /></div>;

  return (
    <div ref={containerRef} className="three-hero-scene" aria-hidden="true">
      <SceneErrorBoundary fallback={fallback}>
        <Canvas
          frameloop={animate ? "always" : "demand"}
          camera={{ position: [0, 0, 7.2], fov: 42 }}
          dpr={mobile ? 1 : [1, 1.2]}
          gl={{ alpha: true, antialias: !mobile, powerPreference: "low-power", failIfMajorPerformanceCaveat: true }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (event) => {
              event.preventDefault();
            });
          }}
        >
          <React.Suspense fallback={null}><SceneContents animate={animate} mobile={mobile} scrollRef={scrollRef} /></React.Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
