"use client";

import * as React from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

/** Scroll-driven elliptical colour-plane transition; remains static for reduced-motion visitors. */
export default function EllipticalWipe() {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 0.48, 1], ["72%", "0%", "-16%"]);
  const scale = useTransform(scrollYProgress, [0, 0.48, 1], [0.72, 1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.78, 1], [0, 1, 1, 0.35]);

  return (
    <div ref={ref} className="elliptical-wipe-track" aria-hidden="true">
      <motion.div
        className="elliptical-wipe-plane"
        style={reduce ? { y: 0, scale: 1, opacity: 0.45 } : { y, scale, opacity }}
      />
    </div>
  );
}
