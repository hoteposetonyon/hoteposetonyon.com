"use client";

import * as React from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const panel: React.CSSProperties = { position: "relative", minHeight: 220, overflow: "hidden", borderRadius: 16, background: "linear-gradient(145deg,#111b2d,#080e19)", display: "grid", placeItems: "center", color: "#edf2ff", padding: 20, boxSizing: "border-box" };
const accent = "#b9a6ff";

export function ParticleTunnel() {
  const reduce = useReducedMotion();
  const rays = React.useMemo(() => Array.from({ length: 32 }, (_, i) => ({ i, angle: i * 11.25, delay: (i % 10) * -0.2 })), []);
  return <div style={{ ...panel, background: "radial-gradient(ellipse at center,#1a2a43,#05070d 78%)" }}>
    {rays.map(({ i, angle, delay }) => <motion.i key={i} style={{ position: "absolute", left: "50%", top: "50%", height: 100 + (i % 5) * 20, width: 1, transformOrigin: "50% 100%", rotate: angle, background: i % 5 ? "#dce8ff" : accent }} animate={reduce ? { opacity: 0.25 } : { scaleY: [0.2, 2.4], opacity: [0, 0.8, 0] }} transition={{ duration: 3.5, delay, repeat: Infinity, ease: "easeIn" }} />)}
    {[0, 1, 2].map(i => <motion.span key={i} style={{ position: "absolute", width: 44, height: 44, border: "1px solid #aebfe955", borderRadius: "50%" }} animate={reduce ? {} : { scale: [1, 7], opacity: [0.6, 0] }} transition={{ duration: 4, delay: i * 1.3, repeat: Infinity }} />)}
    <span style={{ zIndex: 1, fontSize: 10, letterSpacing: ".2em" }}>PARTICLE TUNNEL</span>
  </div>;
}

export function TextReveal({ text = "Ideas into intelligent digital experiences." }: { text?: string }) {
  const reduce = useReducedMotion();
  return <motion.div aria-label={text} style={{ ...panel, display: "flex", flexWrap: "wrap", gap: "0 .28em", justifyContent: "center", fontSize: "clamp(22px,4vw,38px)", fontWeight: 700, letterSpacing: "-.05em" }} initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.045 } } }}>
    {text.split(" ").map((word, i) => <span key={i} style={{ overflow: "hidden" }}><motion.span style={{ display: "inline-block" }} variants={{ hidden: { y: reduce ? 0 : "110%", opacity: reduce ? 1 : 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.7 } } }}>{word}</motion.span></span>)}
  </motion.div>;
}

export function ScrollParallax() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-70, 70]);
  return <div ref={ref} style={panel}><motion.div style={{ y, ...panel, position: "absolute", inset: 0, background: "linear-gradient(135deg,#111c2e,#263956)" }}>SCROLL TO EXPLORE</motion.div></div>;
}

export function InteractiveCard() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 180, damping: 20 });
  const ry = useSpring(0, { stiffness: 180, damping: 20 });
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !ref.current || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  return <motion.div ref={ref} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }} whileHover={reduce ? {} : { y: -7 }} style={{ ...panel, alignItems: "stretch", justifyItems: "start", transformStyle: "preserve-3d", rotateX: rx, rotateY: ry, background: "linear-gradient(145deg,#18243a,#0b111d)" }}><small style={{ color: accent, letterSpacing: ".2em" }}>SELECTED EXPERIMENT</small><strong style={{ alignSelf: "center", fontSize: 30 }}>Build beyond the obvious.</strong><small>EXPLORE THE WORK ↗</small></motion.div>;
}

export function MagneticButton() {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 240, damping: 18 });
  const y = useSpring(0, { stiffness: 240, damping: 18 });
  return <div style={panel}><motion.button type="button" onPointerMove={e => { if (reduce) return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.16); y.set((e.clientY - r.top - r.height / 2) * 0.16); }} onPointerLeave={() => { x.set(0); y.set(0); }} onFocus={() => { x.set(0); y.set(0); }} style={{ x, y, border: 0, borderRadius: 99, padding: "16px 24px", background: accent, color: "#10131b", fontWeight: 800, cursor: "pointer" }}>LET’S BUILD SOMETHING ↗</motion.button></div>;
}

export function TransitionPanel() {
  const [active, setActive] = React.useState(false);
  const reduce = useReducedMotion();
  return <div style={{ ...panel, gap: 20 }}><small>TRANSITION STUDY · 0{active ? 2 : 1}/02</small><div aria-live="polite"><AnimatePresence mode="wait"><motion.strong key={String(active)} initial={reduce ? { opacity: 0 } : { y: 40, opacity: 0, filter: "blur(10px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={{ y: -35, opacity: 0 }} transition={{ duration: 0.6 }} style={{ display: "block", fontSize: 36 }}>{active ? "ENGINEER" : "DESIGN"}</motion.strong></AnimatePresence></div><button onClick={() => setActive(v => !v)} style={{ color: accent, background: "transparent", border: 0, cursor: "pointer" }}>Play transition ↗</button></div>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <div style={{ ...panel, minHeight: 80 }}><motion.div style={{ height: 4, width: "100%", background: accent, originX: 0, scaleX }} /><small>SCROLL PROGRESS</small></div>;
}

export function HorizontalGallery() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-62%"]);
  return <div ref={ref} style={{ ...panel, height: 250 }}><div style={{ width: "100%", overflow: "hidden" }}><motion.div style={{ x, display: "flex", gap: 12, width: "max-content" }}>{["STRATEGY", "DESIGN", "ENGINEERING", "GROWTH"].map((v, i) => <div key={v} style={{ width: 170, height: 150, borderRadius: 14, display: "grid", placeItems: "center", background: ["#18243a", "#26304a", "#202d3d", "#31294a"][i], fontWeight: 800 }}>{v}</div>)}</motion.div></div><small style={{ position: "absolute", bottom: 14 }}>SCROLL TO MOVE THE GALLERY</small></div>;
}

export function ImageReveal() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], reduce ? ["inset(0 0 0 0)", "inset(0 0 0 0)"] : ["inset(0 48% 0 48%)", "inset(0 0 0 0)"]);
  return <div ref={ref} style={panel}><motion.div style={{ ...panel, position: "absolute", inset: 0, clipPath, background: "linear-gradient(120deg,#172b45,#5873a0 50%,#a78bfa)", fontWeight: 800, letterSpacing: ".18em" }}>REVEAL THE STORY</motion.div></div>;
}

export function KineticMarquee({ text = "BUILD · CREATE · CONNECT · " }: { text?: string }) {
  const reduce = useReducedMotion();
  return <div style={{ ...panel, minHeight: 100, whiteSpace: "nowrap" }}>{reduce ? text : <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }}>{text.repeat(4)}</motion.div>}</div>;
}

export function StaggerGrid() {
  const reduce = useReducedMotion();
  return <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.12 } } }} style={{ ...panel, display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 10 }}>{[1, 2, 3, 4, 5, 6].map(n => <motion.div key={n} variants={{ hidden: { opacity: 0, y: 24, scale: 0.92 }, show: { opacity: 1, y: 0, scale: 1 } }} style={{ height: 70, borderRadius: 12, background: ["#263a59", "#3b355d", "#244b55"][n % 3] }} />)}</motion.div>;
}

export function BlurReveal({ text = "Clarity creates momentum." }: { text?: string }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? { opacity: 1 } : { opacity: 0, filter: "blur(14px)", y: 18 }} whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }} style={{ ...panel, fontSize: 28, fontWeight: 700 }}>{text}</motion.div>;
}

export function FloatingLayer() {
  const reduce = useReducedMotion();
  return <div style={panel}>{[0, 1, 2].map(n => <motion.div key={n} animate={reduce ? {} : { y: [-8, 10, -8], rotate: [-3, 3, -3] }} transition={{ duration: 4 + n * 1.3, repeat: Infinity, ease: "easeInOut", delay: n * 0.3 }} style={{ position: "absolute", width: 90 + n * 35, height: 90 + n * 35, borderRadius: n === 1 ? 24 : "50%", border: "1px solid #b2c2ff88", background: n === 1 ? "#8291ff20" : "transparent" }} />)}</div>;
}

export function GradientFlow() {
  const reduce = useReducedMotion();
  return <motion.div animate={reduce ? {} : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} style={{ ...panel, backgroundSize: "220% 220%", backgroundImage: "linear-gradient(115deg,#111b2d,#344a6a,#6a4f8d,#15283d)" }} />;
}

export function ParticleField() {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 65, damping: 20 });
  const y = useSpring(0, { stiffness: 65, damping: 20 });
  const points = React.useMemo(() => Array.from({ length: 32 }, (_, i) => ({ i, x: (i * 37) % 100, y: (i * 61) % 100, dx: Math.sin(i * 2) * 26, dy: Math.cos(i * 3) * 28 })), []);
  return <div ref={ref} onPointerMove={e => { if (!reduce && ref.current) { const b = ref.current.getBoundingClientRect(); x.set(e.clientX - b.left - b.width / 2); y.set(e.clientY - b.top - b.height / 2); } }} onPointerLeave={() => { x.set(0); y.set(0); }} style={{ ...panel, background: "radial-gradient(ellipse at center,#17263d,#080e19 75%)" }}><motion.div style={{ position: "absolute", inset: -50, x: reduce ? 0 : x, y: reduce ? 0 : y, background: "radial-gradient(circle,rgba(154,174,255,.16),transparent 48%)" }} />{points.map(p => <motion.i key={p.i} animate={reduce ? { opacity: 0.4 } : { x: [0, p.dx], y: [0, p.dy], opacity: [0.18, 0.85, 0.18] }} transition={{ duration: 4 + p.i % 5, repeat: Infinity, delay: p.i * 0.04 }} style={{ position: "absolute", left: p.x + "%", top: p.y + "%", width: 2 + p.i % 3, height: 2 + p.i % 3, borderRadius: 99, background: p.i % 5 ? "#d9e6ff" : accent }} />)}<small style={{ zIndex: 1 }}>MOVE TO DISTURB THE FIELD</small></div>;
}

export function CursorGlow() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 90, damping: 18 });
  const y = useSpring(0, { stiffness: 90, damping: 18 });
  return <div ref={ref} onPointerMove={e => { if (!reduce && ref.current) { const b = ref.current.getBoundingClientRect(); x.set(e.clientX - b.left - 90); y.set(e.clientY - b.top - 90); } }} style={{ ...panel, background: "#0a1120" }}><motion.div style={{ position: "absolute", width: 180, height: 180, borderRadius: "50%", x: reduce ? 0 : x, y: reduce ? 0 : y, background: "radial-gradient(circle,rgba(145,130,255,.34),transparent 70%)" }} /><span style={{ zIndex: 1 }}>MOVE YOUR POINTER</span></div>;
}

export function DragCard() {
  const reduce = useReducedMotion();
  return <div style={panel}><motion.div drag={!reduce} dragConstraints={{ left: -70, right: 70, top: -45, bottom: 45 }} dragElastic={0.18} whileTap={{ scale: 1.06 }} style={{ width: 170, height: 115, borderRadius: 16, background: "linear-gradient(135deg,#394e75,#7662a8)", display: "grid", placeItems: "center", fontWeight: 800, cursor: reduce ? "default" : "grab" }}>DRAG ME</motion.div></div>;
}

export function AccordionMotion() {
  const [open, setOpen] = React.useState(false);
  const reduce = useReducedMotion();
  return <div style={{ ...panel, alignItems: "stretch" }}><button type="button" aria-expanded={open} onClick={() => setOpen(v => !v)} style={{ background: "transparent", border: 0, color: "inherit", textAlign: "left", fontSize: 16, cursor: "pointer" }}>How does motion support the story? <span style={{ float: "right" }}>{open ? "−" : "+"}</span></button><AnimatePresence initial={false}><motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.35 }} style={{ overflow: "hidden" }}><p style={{ color: "#aebbd0", lineHeight: 1.7 }}>Motion guides attention, reveals hierarchy and makes interactions feel responsive without distracting from the content.</p></motion.div></AnimatePresence></div>;
}

export function NavIndicator() {
  const [active, setActive] = React.useState(0);
  return <div style={{ ...panel, display: "flex", gap: 22 }}>{["HOME", "WORK", "ABOUT"].map((v, i) => <button type="button" key={v} onClick={() => setActive(i)} style={{ position: "relative", border: 0, background: "transparent", color: active === i ? "#f3f5ff" : "#8290a8", padding: "10px 0", cursor: "pointer" }}>{v}{active === i && <motion.span layoutId="motion-lab-navline" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 2, background: accent }} />}</button>)}</div>;
}

export function CounterRoll({ value = 250, label = "PROJECT MILESTONE" }: { value?: number; label?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = React.useState(reduce ? value : 0);
  React.useEffect(() => {
    if (!seen || reduce) { setN(value); return; }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => { const p = Math.min(1, (now - start) / 1200); setN(Math.round(value * (1 - Math.pow(1 - p, 3)))); if (p < 1) frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, value, reduce]);
  return <div ref={ref} style={{ ...panel, alignItems: "start" }}><strong style={{ fontSize: 54, letterSpacing: "-.06em" }}>{n.toLocaleString()}</strong><small style={{ letterSpacing: ".18em", color: "#9baac3" }}>{label}</small></div>;
}

export function OrbitingElements() {
  const reduce = useReducedMotion();
  return <div style={{ ...panel, background: "radial-gradient(circle,#1a2942,#080e18 72%)" }}><div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg,#8c80d9,#3c597d)", boxShadow: "0 0 35px #9687ff55" }} /><motion.div animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} style={{ position: "absolute", width: 170, height: 170, border: "1px solid #becdff55", borderRadius: "50%" }}><span style={{ position: "absolute", left: 6, top: 76, width: 15, height: 15, borderRadius: "50%", background: accent, boxShadow: "0 0 15px " + accent }} /></motion.div></div>;
}

export function Preloader({ label = "LOADING EXPERIENCE" }: { label?: string }) {
  const reduce = useReducedMotion();
  return <div style={{ ...panel, gap: 16 }}><motion.div animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }} style={{ width: 42, height: 42, borderRadius: "50%", border: "2px solid #becdff30", borderTopColor: accent }} /><motion.small animate={reduce ? {} : { opacity: [0.35, 1, 0.35] }} transition={{ duration: 1.4, repeat: Infinity }} style={{ letterSpacing: ".22em" }}>{label}</motion.small></div>;
}

const studies = [
  ["01", "Cinematic particle tunnel", ParticleTunnel],
  ["02", "Animated text reveal", TextReveal],
  ["03", "Image / portrait reveal", ImageReveal],
  ["04", "Staggered entrance", StaggerGrid],
  ["05", "Animated preloader", Preloader],
  ["06", "Scroll-triggered reveal", BlurReveal],
  ["07", "Parallax movement", ScrollParallax],
  ["08", "Horizontal drag / scroll", HorizontalGallery],
  ["09", "Scroll-driven storytelling", ScrollProgress],
  ["10", "Smooth section movement", FloatingLayer],
  ["11", "3D card tilt", InteractiveCard],
  ["12", "Magnetic button response", MagneticButton],
  ["13", "Hover image transition", ImageReveal],
  ["14", "Cursor-reactive environment", CursorGlow],
  ["15", "Interactive particle system", ParticleField],
  ["16", "3D environment depth", FloatingLayer],
  ["17", "3D object rotation", OrbitingElements],
  ["18", "Animated gradient atmosphere", GradientFlow],
  ["19", "Abstract motion graphics", TransitionPanel],
  ["20", "Cinematic page transition", TransitionPanel],
  ["21", "Animated navigation response", NavIndicator],
  ["22", "Kinetic typography", KineticMarquee],
] as const;

export default function MotionLab() {
  return <section className="motion-lab container" aria-labelledby="motion-lab-title">
    <div className="motion-lab-heading"><p className="section-kicker">INTERACTION STUDIES / 01—22</p><h1 id="motion-lab-title">Motion, made <span className="gradient-text">tangible.</span></h1><p>A working library of depth, movement and interaction experiments, translated into native React components.</p></div>
    <div className="motion-lab-grid">{studies.map(([number, title, Component]) => <article className="motion-lab-card" key={number}><div className="motion-lab-preview"><Component /></div><div className="motion-lab-card-meta"><span>{number}</span><h2>{title}</h2></div></article>)}</div>
  </section>;
}
