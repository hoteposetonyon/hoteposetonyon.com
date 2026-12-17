"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import CinematicOpening from "./CinematicOpening";
import { HeroVisual } from "./PortfolioMotion";

const ThreeHeroScene = dynamic(() => import("./ThreeHeroScene"), {
  ssr: false,
  loading: () => (
    <div className="three-hero-scene three-hero-fallback three-hero-static" data-render-mode="loading" aria-hidden="true">
      <span />
    </div>
  ),
});

export default function HeroExperience() {
  // Start with the lightweight treatment. Enable WebGL only after the client
  // confirms that the visitor has not requested reduced motion.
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
          : (
            <div className="three-hero-scene three-hero-fallback three-hero-static" data-render-mode="static" aria-hidden="true">
              <span />
            </div>
          )}
        <HeroVisual />
      </div>
    </>
  );
}
