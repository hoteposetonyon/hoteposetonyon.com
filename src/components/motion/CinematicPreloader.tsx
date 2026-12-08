"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function CinematicPreloader() {
  const [visible, setVisible] = React.useState(false);
  const reduce = useReducedMotion();
  React.useLayoutEffect(() => {
    if (reduce) {
      setVisible(false);
      return;
    }
    try {
      if (sessionStorage.getItem("hotepo-intro-seen")) return;
      setVisible(true);
      const done = window.setTimeout(() => {
        setVisible(false);
        sessionStorage.setItem("hotepo-intro-seen", "1");
      }, 1450);
      return () => window.clearTimeout(done);
    } catch {
      return;
    }
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="cinematic-preloader" initial={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.82, ease: [0.76, 0, 0.24, 1] } }} aria-label="Loading portfolio" role="status">
          <motion.div className="preloader-orb" initial={{ scale: 0.25, rotate: -35, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }} />
          <motion.div className="preloader-name" initial={{ opacity: 0, y: 16, letterSpacing: "0.35em" }} animate={{ opacity: 1, y: 0, letterSpacing: "0.08em" }} transition={{ delay: 0.3, duration: 0.65 }}>HOTEPO SETONYON</motion.div>
          <motion.div className="preloader-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.2, duration: 0.95, ease: "easeInOut" }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
