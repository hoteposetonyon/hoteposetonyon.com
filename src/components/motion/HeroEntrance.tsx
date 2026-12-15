"use client";

import * as React from "react";
import { motion } from "motion/react";

export default function HeroEntrance({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const [animationState, setAnimationState] = React.useState<"pending" | "running" | "complete">("pending");

  return (
    <motion.div
      className={className}
      data-hero-entrance="true"
      data-animation-state={animationState}
      initial={{ opacity: 0, y: 34, filter: "blur(10px)", clipPath: "inset(0 0 18% 0)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] }}
      onAnimationStart={() => setAnimationState("running")}
      onAnimationComplete={() => setAnimationState("complete")}
    >
      {children}
    </motion.div>
  );
}
