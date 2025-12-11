"use client";

import { ReactNode } from "react";

export default function ParallaxContainer({ children, className = "", intensity = 12 }: { children: ReactNode; className?: string; intensity?: number }) {
  return <div className={className} data-parallax-intensity={intensity}>{children}</div>;
}
