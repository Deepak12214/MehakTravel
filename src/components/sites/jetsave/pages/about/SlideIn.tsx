"use client";

import { Reveal } from "@/components/sites/jetsave/ui/Reveal";

type Props = {
  from: "left" | "right";
  className?: string;
  children: React.ReactNode;
};

/** Elementor slideInLeft / slideInRight (animated-slow = 2s, no fade) played once when the element enters the viewport. */
export function SlideIn({ from, className, children }: Props) {
  return (
    <Reveal animation={from === "right" ? "slideInRight" : "slideInLeft"} className={className}>
      {children}
    </Reveal>
  );
}
