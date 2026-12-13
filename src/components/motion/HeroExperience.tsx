"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import CinematicOpening from "./CinematicOpening";
import { HeroVisual } from "./PortfolioMotion";

const ThreeHeroScene = dynamic(() => import("./ThreeHeroScene"), {
  ssr: false,
  loading: () => <div className="three-hero-fallback three-hero-static" aria-hidden="true"><span /></div>,
});

export default function HeroExperience() {
  const [enable3D, setEnable3D] = React.useState(false);

  React.useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnable3D(!motionQuery.matches);
    update();
    motionQuery.addEventListener("change", update);
    return () => motionQuery.removeEventListener("change", update);
  }, []);

  return (
    <>
      <CinematicOpening />
      <div className="hero-experience">
        {enable3D
          ? <ThreeHeroScene />
          : <div className="three-hero-fallback three-hero-static" aria-hidden="true"><span /></div>}
        <HeroVisual />
      </div>
    </>
  );
}
