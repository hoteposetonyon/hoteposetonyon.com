"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import CinematicPreloader from "./CinematicPreloader";
import { HeroVisual } from "./PortfolioMotion";

const ThreeHeroScene = dynamic(() => import("./ThreeHeroScene"), {
  ssr: false,
  loading: () => <div className="three-hero-fallback three-hero-static" aria-hidden="true"><span /></div>,
});

export default function HeroExperience() {
  const [enable3D, setEnable3D] = React.useState(false);
  const reduce = useReducedMotion();
  React.useEffect(() => {
    const query = window.matchMedia("(max-width: 800px), (pointer: coarse), (prefers-reduced-motion: reduce)");
    const update = () => setEnable3D(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return <>
    <CinematicPreloader />
    <div className="hero-experience">
      {enable3D && !reduce ? <ThreeHeroScene /> : <div className="three-hero-fallback three-hero-static" aria-hidden="true"><span /></div>}
      <motion.div className="hero-copy-wipe" aria-hidden="true" initial={reduce ? false : { clipPath: "ellipse(0% 0% at 50% 50%)", opacity: 0 }} animate={{ clipPath: "ellipse(100% 100% at 50% 50%)", opacity: 1 }} transition={{ duration: 1.35, delay: 0.15, ease: [0.76, 0, 0.24, 1] }} />
      <HeroVisual />
    </div>
  </>;
}
