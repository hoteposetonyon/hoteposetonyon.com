"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioMotionController() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .fromTo("[data-gsap-hero-copy] .eyebrow", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.7 })
          .fromTo("[data-gsap-hero-copy] h1", { autoAlpha: 0, y: 34, clipPath: "inset(0 0 16% 0)" }, { autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 1.05 }, "-=0.38")
          .fromTo("[data-gsap-hero-copy] .hero-copy", { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.72 }, "-=0.48")
          .fromTo("[data-gsap-hero-copy] .hero-actions", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.62 }, "-=0.4")
          .fromTo("[data-gsap-hero-copy] .hero-foot", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, "-=0.25");

        gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]").forEach((element) => {
          gsap.fromTo(element, { autoAlpha: 0, y: 46, clipPath: "inset(0 0 12% 0)" }, {
            autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.95,
            ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });

        const hero = document.querySelector<HTMLElement>(".hero");
        if (hero) gsap.to(".hero-experience", {
          yPercent: -7, scale: 0.965, ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.8 },
        });

        gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
          const title = card.querySelector("h3");
          if (!title) return;
          card.addEventListener("pointerenter", () => gsap.to(title, { x: 5, duration: 0.25, overwrite: true }));
          card.addEventListener("pointerleave", () => gsap.to(title, { x: 0, duration: 0.3, overwrite: true }));
        });
      }, document.body);
      ScrollTrigger.refresh();
      return () => context.revert();
    });
    return () => media.revert();
  }, []);
  return null;
}
