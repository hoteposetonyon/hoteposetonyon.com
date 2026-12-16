"use client";
import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export default function CursorAtmosphere() {
  const reduce = useReducedMotion();
  const [finePointer, setFinePointer] = React.useState(false);
  const px = useMotionValue(-240);
  const py = useMotionValue(-240);
  const x = useSpring(px, { stiffness: 110, damping: 24, mass: 0.35 });
  const y = useSpring(py, { stiffness: 110, damping: 24, mass: 0.35 });

  React.useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    if (!finePointer || reduce) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      px.set(event.clientX);
      py.set(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [finePointer, reduce, px, py]);

  if (!finePointer || reduce) return null;
  return <motion.div className="cursor-atmosphere" aria-hidden="true" style={{ x, y }} />;
}
