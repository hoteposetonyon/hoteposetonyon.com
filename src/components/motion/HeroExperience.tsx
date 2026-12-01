"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import CinematicPreloader from "./CinematicPreloader";
import { HeroVisual } from "./PortfolioMotion";

const ThreeHeroScene = dynamic(() => import("./ThreeHeroScene"), {
  ssr: false,
  loading: () => <div className="three-hero-fallback three-hero-static" aria-hidden="true"><span /></div>,
});

export default function HeroExperience() {
  const [enable3D, setEnable3D] = React.useState(false);

  React.useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 650px), (pointer: coarse)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnable3D(!mobileQuery.matches && !motionQuery.matches);
    update();
    mobileQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    return () => {
      mobileQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  return (
    <>
      <CinematicPreloader />
      <div className="hero-experience">
        {enable3D
          ? <ThreeHeroScene />
          : <div className="three-hero-fallback three-hero-static" aria-hidden="true"><span /></div>}
        <HeroVisual />
      </div>
    </>
  );
}
