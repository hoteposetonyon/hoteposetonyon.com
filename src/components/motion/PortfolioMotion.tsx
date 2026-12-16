"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  useScroll,
  useSpring,
  useInView,
} from "motion/react";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  // Hooks must be called unconditionally. Keep the spring subscribed in every
  // render, then select the unsmoothed value when reduced motion is requested.
  const smoothedScaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 28,
    restDelta: 0.001,
  });
  const scaleX = reduce ? scrollYProgress : smoothedScaleX;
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
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12, margin: "0px 0px -6% 0px" });
  const visible = { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" };
  const hidden = { opacity: 0, y: 46, scale: 0.98, filter: "blur(8px)" };

  return (
    <motion.div
      ref={ref}
      className={className}
      data-motion-reveal="true"
      initial={reduce ? false : hidden}
      animate={reduce || isInView ? visible : hidden}
      transition={{ duration: reduce ? 0 : 0.86, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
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
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.13);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  }
  function reset() { x.set(0); y.set(0); }

  return (
    <motion.a
      href={href}
      className={className}
      style={reduce ? undefined : { x: sx, y: sy }}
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

  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left - rect.width / 2) * 0.025);
    py.set((event.clientY - rect.top - rect.height / 2) * 0.025);
  }
  function reset() { px.set(0); py.set(0); }

  return (
    <div ref={ref} className="hero-visual-motion hero-portrait-motion" onPointerMove={move} onPointerLeave={reset}>
      <motion.div className="hero-portrait-frame" style={reduce ? undefined : { x, y }}>
        <Image
          src="/images/hero-upload/file_000000001e9481f4b0074a3a7f0a5ba2.png"
          alt="Portrait of Hotepo Setonyon wearing a burgundy hoodie"
          fill
          priority
          sizes="(max-width: 800px) 82vw, 42vw"
          className="hero-portrait-image"
        />
      </motion.div>
    </div>
  );
}

export function MotionCard({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1, margin: "0px 0px -5% 0px" });
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateXRaw = useTransform(pointerY, [-0.5, 0.5], [5, -5]);
  const rotateYRaw = useTransform(pointerX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useSpring(rotateXRaw, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 180, damping: 22 });
  const visible = { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" };
  const hidden = { opacity: 0, y: 38, scale: 0.975, filter: "blur(5px)" };

  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }
  function reset() { pointerX.set(0); pointerY.set(0); }

  return (
    <motion.div
      ref={ref}
      className={className}
      data-motion-card="true"
      initial={reduce ? false : hidden}
      animate={reduce || isInView ? visible : hidden}
      onPointerMove={move}
      onPointerLeave={reset}
      whileHover={reduce ? undefined : { y: -7 }}
      whileTap={reduce ? undefined : { scale: 0.975, y: -2 }}
      transition={{ duration: reduce ? 0 : 0.82, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1], scale: { type: "spring", stiffness: 260, damping: 22 } }}
      style={reduce ? undefined : { transformPerspective: 900, rotateX, rotateY }}
    >
      {children}
    </motion.div>
  );
}

export function KineticMarquee({ text = "BUILD • CREATE • EXPLORE • REPEAT • " }: { text?: string }) {
  const reduce = useReducedMotion();
  const [paused, setPaused] = React.useState(false);

  if (reduce) {
    return <div className="kinetic-marquee kinetic-marquee-static">{text.replaceAll("•", "·")}</div>;
  }

  return (
    <div className={`kinetic-marquee${paused ? " is-paused" : ""}`}>
      <span className="sr-only">{text.replaceAll("•", "·")}</span>
      <div className="kinetic-marquee-track" aria-hidden="true">
        <span>{text}{text}</span><span>{text}{text}</span>
      </div>
      <button
        type="button"
        className="kinetic-marquee-toggle"
        aria-label={paused ? "Resume marquee animation" : "Pause marquee animation"}
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
