"use client";

import * as React from "react";

export default function HeroEntrance({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={["hero-entrance", className].filter(Boolean).join(" ")}
      data-hero-entrance="true"
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
