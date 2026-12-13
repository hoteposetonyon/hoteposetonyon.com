"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Elliptical colour-plane transition that rises into view as the visitor leaves the hero. */
export default function EllipticalWipe() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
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
        style={reduce ? undefined : { y, scale, opacity }}
      />
    </div>
  );
}
