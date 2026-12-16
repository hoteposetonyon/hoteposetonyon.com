"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const particles = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  angle: (index / 36) * Math.PI * 2,
  delay: (index % 9) * 0.07,
  distance: 42 + (index % 6) * 11,
}));

/** First-visit cinematic opening. It is ornamental and is omitted for reduced-motion users. */
export default function CinematicOpening() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (reduce) {
      setVisible(false);
      return;
    }

    let timer: number | undefined;
    try {
      if (sessionStorage.getItem("hotepo-cinematic-opening")) return;
      setVisible(true);
      timer = window.setTimeout(() => {
        setVisible(false);
        try {
          sessionStorage.setItem("hotepo-cinematic-opening", "1");
        } catch {
          // Storage can be disabled. The intro still completes for this visit.
        }
      }, 2100);
    } catch {
      // If storage access is blocked, do not prevent the page from becoming usable.
      setVisible(false);
    }

    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cinematic-opening"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="cinematic-opening-tunnel" aria-hidden="true">
            {particles.map((particle) => (
              <motion.i
                key={particle.id}
                style={{ left: "50%", top: "50%" }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                animate={{
                  x: Math.cos(particle.angle) * particle.distance + "vw",
                  y: Math.sin(particle.angle) * particle.distance + "vh",
                  opacity: [0, 0.9, 0],
                  scale: [0.4, 1.5, 0.2],
                }}
                transition={{ duration: 1.45, delay: particle.delay, ease: "easeOut" }}
              />
            ))}
          </div>
          <motion.div
            className="cinematic-opening-iris"
            initial={{ clipPath: "ellipse(0% 0% at 50% 50%)", opacity: 1 }}
            animate={{ clipPath: "ellipse(100% 100% at 50% 50%)", opacity: [1, 1, 0] }}
            transition={{ duration: 1.65, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
          />
          <div className="cinematic-opening-lockup">
            <motion.span
              initial={{ opacity: 0, y: 22, letterSpacing: "0.55em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.18em" }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              HOTEPO SETONYON
            </motion.span>
            <motion.div
              className="cinematic-opening-rule"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.65, ease: "easeInOut" }}
            />
            <motion.small
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.72, y: 0 }}
              transition={{ duration: 0.55, delay: 0.85 }}
            >
              IDEAS INTO EXPERIENCES
            </motion.small>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
