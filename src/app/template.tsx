"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={reduce ? false : { opacity: 0, clipPath: "ellipse(0% 0% at 50% 50%)" }}
        animate={{ opacity: 1, clipPath: "ellipse(150% 150% at 50% 50%)" }}
        exit={reduce ? undefined : { opacity: 0, clipPath: "ellipse(0% 0% at 50% 50%)" }}
        transition={{ duration: reduce ? 0 : 0.78, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
