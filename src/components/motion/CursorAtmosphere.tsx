"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export default function CursorAtmosphere() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = React.useState(false);
  const px = useMotionValue(-200);
  const py = useMotionValue(-200);
  const x = useSpring(px, { stiffness: 110, damping: 24, mass: 0.35 });
  const y = useSpring(py, { stiffness: 110, damping: 24, mass: 0.35 });

  React.useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(finePointer.matches && !reduce);
    update();
    finePointer.addEventListener("change", update);
    return () => finePointer.removeEventListener("change", update);
  }, [reduce]);

  if (!enabled) return null;
  return (
    <motion.div
      className="cursor-atmosphere"
      aria-hidden="true"
      style={{ x, y }}
      onPointerMove={(event) => { px.set(event.clientX); py.set(event.clientY); }}
    />
  );
}
