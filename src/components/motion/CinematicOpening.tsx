"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";

const particles = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  angle: (index / 36) * Math.PI * 2,
  delay: (index % 9) * 0.07,
  distance: 42 + (index % 6) * 11,
}));

const STORAGE_KEY = "hotepo-cinematic-opening";

/**
 * First-visit opening. The overlay is present in the initial markup so the
 * page does not flash before the animation starts. Returning visitors and
 * reduced-motion users have it removed in a layout effect before paint.
 */
export default function CinematicOpening() {
  const [visible, setVisible] = React.useState(true);

  React.useLayoutEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    const syncPreference = () => {
      if (query.matches) {
        if (timer !== undefined) window.clearTimeout(timer);
        document.documentElement.dataset.cinematicOpeningHidden = "true";
        setVisible(false);
        return;
      }

      let alreadySeen = false;
      try {
        alreadySeen = Boolean(window.sessionStorage.getItem(STORAGE_KEY));
      } catch {
        // A storage restriction should not prevent the first-visit intro.
      }

      if (alreadySeen) {
        document.documentElement.dataset.cinematicOpeningHidden = "true";
        setVisible(false);
        return;
      }

      delete document.documentElement.dataset.cinematicOpeningHidden;
      setVisible(true);
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setVisible(false);
        document.documentElement.dataset.cinematicOpeningHidden = "true";
        try {
          window.sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // The intro is decorative; storage restrictions must not block it.
        }
      }, 2100);
    };

    syncPreference();
    query.addEventListener("change", syncPreference);
    return () => {
      query.removeEventListener("change", syncPreference);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cinematic-opening"
          role="status"
          aria-label="Introducing Hotepo Setonyon"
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
