"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uResolution;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    vec2 p = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    float t = uTime * 0.12;
    float n = noise(p * 3.2 + vec2(t, -t * 0.7));
    float wave = sin(length(p) * 13.0 - uTime * 0.48 + uScroll * 5.0);
    float rings = 1.0 - smoothstep(0.15, 0.96, abs(wave + n * 0.42));
    float center = exp(-length(p) * 2.8);
    vec3 blue = vec3(0.035, 0.20, 0.72);
    vec3 violet = vec3(0.27, 0.08, 0.62);
    vec3 coral = vec3(1.0, 0.16, 0.31);
    vec3 color = mix(blue, violet, smoothstep(-0.8, 0.8, p.x + n * 0.3));
    color = mix(color, coral, smoothstep(0.35, 1.0, wave * 0.5 + n * 0.5) * 0.42);
    float glow = rings * 0.13 + center * 0.16;
    color *= glow;
    float vignette = 1.0 - smoothstep(0.12, 1.2, length(p));
    gl_FragColor = vec4(color * vignette, glow * vignette);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function ShaderAtmosphere({ active, scroll }: {
  active: boolean;
  scroll: React.MutableRefObject<number>;
}) {
  const material = React.useRef<THREE.ShaderMaterial>(null);
  const uniforms = React.useMemo(() => ({
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
  }), []);

  useFrame((state, delta) => {
    if (!active || !material.current) return;
    uniforms.uTime.value += Math.min(delta, 0.04);
    uniforms.uScroll.value = THREE.MathUtils.damp(uniforms.uScroll.value, scroll.current, 3, delta);
    uniforms.uResolution.value.set(state.size.width, state.size.height);
  });

  return (
    <mesh position={[0, 0, -3]} scale={[13, 8, 1]} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function EnergyCore({ animate, pointer }: {
  animate: boolean;
  pointer: React.MutableRefObject<THREE.Vector2>;
}) {
  const group = React.useRef<THREE.Group>(null);
  const core = React.useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!animate || !group.current || !core.current) return;
    const dt = Math.min(delta, 0.04);
    group.current.rotation.y += dt * 0.12;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.12;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, pointer.current.y * 0.12, 2, dt);
    core.current.rotation.x += dt * 0.16;
    core.current.rotation.y += dt * 0.22;
  });

  return (
    <group ref={group}>
      <Float speed={animate ? 1.15 : 0} rotationIntensity={animate ? 0.16 : 0} floatIntensity={animate ? 0.22 : 0}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.12, 1]} />
          <meshPhysicalMaterial
            color="#1d5fff"
            roughness={0.3}
            metalness={0.48}
            clearcoat={0.65}
            emissive="#3511a8"
            emissiveIntensity={0.35}
          />
        </mesh>
        <mesh scale={1.055}>
          <icosahedronGeometry args={[1.12, 1]} />
          <meshBasicMaterial color="#ff465c" wireframe transparent opacity={0.22} />
        </mesh>
      </Float>
      {[1.65, 2.05, 2.48].map((radius, index) => (
        <mesh key={radius} rotation={[0.6 + index * 0.55, 0.2 + index * 0.7, index * 0.4]}>
          <torusGeometry args={[radius, 0.006 + index * 0.001, 6, 64]} />
          <meshBasicMaterial
            color={index === 1 ? "#ff465c" : index === 2 ? "#873bff" : "#176bff"}
            transparent
            opacity={0.68 - index * 0.12}
          />
        </mesh>
      ))}
      <pointLight color="#176bff" intensity={4} distance={7} />
      <pointLight color="#ff465c" intensity={1.5} distance={5} position={[2, -1, 1]} />
    </group>
  );
}

function SceneContents({ animate, mobile, scroll, pointer }: {
  animate: boolean;
  mobile: boolean;
  scroll: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<THREE.Vector2>;
}) {
  return (
    <>
      <ShaderAtmosphere active={animate} scroll={scroll} />
      <ambientLight intensity={0.8} />
      {!mobile && (
        <Stars
          radius={30}
          depth={20}
          count={72}
          factor={1.4}
          saturation={0}
          fade
          speed={animate ? 0.12 : 0}
        />
      )}
      <EnergyCore animate={animate} pointer={pointer} />
      {!mobile && animate && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.42} luminanceThreshold={0.38} luminanceSmoothing={0.3} mipmapBlur />
        </EffectComposer>
      )}
    </>
  );
}

class SceneErrorBoundary extends React.Component<{
  onError: () => void;
  children: React.ReactNode;
}, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function StaticScene({ state = "fallback" }: { state?: "fallback" | "static" }) {
  return (
    <div className="three-hero-scene three-hero-fallback three-hero-static" data-render-mode={state} aria-hidden="true">
      <span />
    </div>
  );
}

export default function ThreeHeroScene() {
  const [inView, setInView] = React.useState(false);
  const [documentVisible, setDocumentVisible] = React.useState(true);
  const [mobile, setMobile] = React.useState(false);
  const [contextLost, setContextLost] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const contextCleanupRef = React.useRef<(() => void) | null>(null);
  const scroll = React.useRef(0);
  const pointer = React.useRef(new THREE.Vector2(0, 0));

  React.useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 900px), (pointer: coarse)");
    const updateMobile = () => setMobile(mobileQuery.matches);
    const updateVisibility = () => setDocumentVisible(document.visibilityState === "visible");

    updateMobile();
    updateVisibility();
    mobileQuery.addEventListener("change", updateMobile);
    document.addEventListener("visibilitychange", updateVisibility);

    let observer: IntersectionObserver | undefined;
    if (containerRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { rootMargin: "100px", threshold: 0.01 },
      );
      observer.observe(containerRef.current);
    } else {
      setInView(true);
    }

    let frame = 0;
    const updateScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        scroll.current = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        frame = 0;
      });
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    return () => {
      mobileQuery.removeEventListener("change", updateMobile);
      document.removeEventListener("visibilitychange", updateVisibility);
      observer?.disconnect();
      window.removeEventListener("scroll", updateScroll);
      if (frame) window.cancelAnimationFrame(frame);
      contextCleanupRef.current?.();
      contextCleanupRef.current = null;
    };
  }, []);

  const animate = inView && documentVisible && !contextLost && !failed;

  if (failed) return <StaticScene />;

  return (
    <div
      ref={containerRef}
      className="three-hero-scene"
      data-render-mode={contextLost ? "context-lost" : animate ? "running" : "paused"}
      aria-hidden="true"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointer.current.set(
          ((event.clientX - rect.left) / rect.width) * 2 - 1,
          -(((event.clientY - rect.top) / rect.height) * 2 - 1),
        );
      }}
      onPointerLeave={() => pointer.current.set(0, 0)}
    >
      <SceneErrorBoundary onError={() => setFailed(true)}>
        {contextLost && <div className="three-hero-static three-hero-context-fallback"><span /></div>}
        <Canvas
          frameloop={animate ? "always" : "demand"}
          camera={{ position: [0, 0, 7.2], fov: 42 }}
          dpr={mobile ? 1 : [1, 1.25]}
          gl={{ alpha: true, antialias: !mobile, powerPreference: "low-power" }}
          fallback={<div className="three-hero-fallback three-hero-static three-hero-canvas-fallback"><span /></div>}
          onCreated={({ gl, invalidate }) => {
            const canvas = gl.domElement;
            const handleContextLost = (event: Event) => {
              event.preventDefault();
              setContextLost(true);
            };
            const handleContextRestored = () => {
              setContextLost(false);
              invalidate();
            };

            canvas.addEventListener("webglcontextlost", handleContextLost);
            canvas.addEventListener("webglcontextrestored", handleContextRestored);
            contextCleanupRef.current = () => {
              canvas.removeEventListener("webglcontextlost", handleContextLost);
              canvas.removeEventListener("webglcontextrestored", handleContextRestored);
            };
          }}
        >
          <React.Suspense fallback={null}>
            <SceneContents animate={animate} mobile={mobile} scroll={scroll} pointer={pointer} />
          </React.Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
