"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  useScroll,
  useSpring,
} from "motion/react";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });
  return <motion.div className="motion-progress" style={{ scaleX }} aria-hidden="true" />;
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(7px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function MagneticLink({
  children,
  className,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });
  function move(event: React.PointerEvent<HTMLAnchorElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.13);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  }
  function reset() { x.set(0); y.set(0); }
  return (
    <motion.a
      href={href}
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={move}
      onPointerLeave={reset}
      onFocus={reset}
      whileTap={reduce ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.a>
  );
}

export function HeroVisual() {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 90, damping: 22 });
  const y = useSpring(py, { stiffness: 90, damping: 22 });
  const particles = React.useMemo(
    () => Array.from({ length: 34 }, (_, i) => ({
      id: i,
      left: (i * 37 + 11) % 100,
      top: (i * 61 + 7) % 100,
      size: i % 5 === 0 ? 3 : 2,
      drift: 8 + (i % 5) * 5,
    })),
    []
  );
  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left - rect.width / 2) * 0.055);
    py.set((event.clientY - rect.top - rect.height / 2) * 0.055);
  }
  function reset() { px.set(0); py.set(0); }
  return (
    <div ref={ref} className="hero-visual-motion" onPointerMove={move} onPointerLeave={reset}>
      <motion.div className="hero-visual-parallax" style={{ x, y }}>
        <div className="hero-visual-aura" />
        <motion.div className="hero-orbit hero-orbit-a" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }}>
          <i />
        </motion.div>
        <motion.div className="hero-orbit hero-orbit-b" animate={reduce ? undefined : { rotate: -360 }} transition={{ duration: 46, repeat: Infinity, ease: "linear" }}>
          <i />
        </motion.div>
        <motion.div className="hero-core" animate={reduce ? undefined : { scale: [1, 1.035, 1], rotate: [0, 3, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
          <span>HS</span>
        </motion.div>
        {particles.map((particle) => (
          <motion.i
            key={particle.id}
            className="hero-particle"
            style={{ left: particle.left + "%", top: particle.top + "%", width: particle.size, height: particle.size }}
            animate={reduce ? undefined : { y: [0, -particle.drift, 0], opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.4, 0.8] }}
            transition={{ duration: 3.8 + particle.id % 5, delay: particle.id * 0.06, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </motion.div>
      <motion.div className="floating-tag tag-ai" initial={reduce ? false : { opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.7 }}>
        <span className="tag-icon">✳</span><span><b>AI PRODUCT BUILDING</b><small>Ideas → working products</small></span>
      </motion.div>
      <motion.div className="floating-tag tag-creative" initial={reduce ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, duration: 0.7 }}>
        <span className="tag-icon">✎</span><span><b>CREATIVE THINKING</b><small>Stories → experiences</small></span>
      </motion.div>
      <div className="art-caption">TECHNOLOGY WITH A HUMAN POINT OF VIEW <span>01 / 04</span></div>
    </div>
  );
}

export function MotionCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateXRaw = useTransform(pointerY, [-0.5, 0.5], [5, -5]);
  const rotateYRaw = useTransform(pointerX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useSpring(rotateXRaw, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 180, damping: 22 });
  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }
  function reset() { pointerX.set(0); pointerY.set(0); }
  return (
    <motion.div
      ref={ref}
      className={className}
      onPointerMove={move}
      onPointerLeave={reset}
      whileHover={reduce ? undefined : { y: -7 }}
      whileTap={reduce ? undefined : { scale: 0.99 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={reduce ? undefined : { transformPerspective: 900, rotateX, rotateY }}
    >
      {children}
    </motion.div>
  );
}

export function KineticMarquee({ text = "BUILD • CREATE • EXPLORE • REPEAT • " }: { text?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className="kinetic-marquee kinetic-marquee-static">{text.replaceAll("•", "·")}</div>;
  return (
    <div className="kinetic-marquee">
      <span className="sr-only">{text.replaceAll("•", "·")}</span>
      <motion.div
        className="kinetic-marquee-track"
        aria-hidden="true"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        <span>{text}{text}</span><span>{text}{text}</span>
      </motion.div>
    </div>
  );
}
