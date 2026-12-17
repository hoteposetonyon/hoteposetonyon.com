"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export default function HeroEntrance({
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
      data-motion-entrance="true"
      initial={reduce ? false : { opacity: 0, y: 34, filter: "blur(10px)", clipPath: "inset(0 0 18% 0)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 1.05, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
