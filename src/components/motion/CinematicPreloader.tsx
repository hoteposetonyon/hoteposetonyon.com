"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * Optional compact preloader. Kept for explicit use, but never delays content
 * when reduced motion is requested or session storage is unavailable.
 */
export default function CinematicPreloader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (reduce) {
      setVisible(false);
      return;
    }

    let done: number | undefined;
    try {
      if (sessionStorage.getItem("hotepo-intro-seen")) return;
      setVisible(true);
      done = window.setTimeout(() => {
        setVisible(false);
        try {
          sessionStorage.setItem("hotepo-intro-seen", "1");
        } catch {
          // A storage restriction must not leave an intro overlay stuck.
        }
      }, 1450);
    } catch {
      setVisible(false);
    }

    return () => {
      if (done !== undefined) window.clearTimeout(done);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cinematic-preloader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
        >
          <motion.div className="preloader-orb" initial={{ scale: 0.25, rotate: -35, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }} />
          <motion.div className="preloader-name" initial={{ opacity: 0, y: 16, letterSpacing: "0.35em" }} animate={{ opacity: 1, y: 0, letterSpacing: "0.08em" }} transition={{ delay: 0.3, duration: 0.65 }}>HOTEPO SETONYON</motion.div>
          <motion.div className="preloader-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.2, duration: 0.95, ease: "easeInOut" }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
