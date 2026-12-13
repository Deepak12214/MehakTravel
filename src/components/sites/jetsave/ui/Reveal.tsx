"use client";

import { useEffect, useRef, useState, type AnimationEvent, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Elementor-style entrance animation, reproduced from how the source site behaves:
 *  1. the element is hidden (visibility: hidden) until its trigger,
 *  2. the trigger is "the page preloader has finished" AND (unless `immediate`) "the element's top has
 *     entered the viewport" (Elementor's waypoint, offset 100%),
 *  3. after `delay` ms the animation plays once with Elementor's own keyframes
 *     (fadeInUp / fadeInDown / slideIn{Up,Down,Left,Right}) for 2s ("animated-slow"), fill-mode both.
 * Keyframes and classes live in globals.css (`jet-rv`, `jet-an`, `jet-a-<name>`).
 */
export type EntranceAnimation =
  | "fadeInUp"
  | "fadeInDown"
  | "slideInUp"
  | "slideInDown"
  | "slideInLeft"
  | "slideInRight"
  | "planeRise";

/** keys of animations that already played in this page session (survives a carousel rebuilding its slides) */
const PLAYED = new Set<string>();

type Props = {
  animation: EntranceAnimation;
  /** play only once even if the element is unmounted and mounted again (e.g. looped carousel slide copies) */
  onceKey?: string;
  /** when this value changes the entrance plays again (used for layout-level elements on page navigation) */
  replayKey?: string;
  /** ms to wait after the trigger before the animation starts */
  delay?: number;
  /** ms; Elementor "animated-slow" is 2000 (the default here), default speed is 1250, fast is 750 */
  duration?: number;
  /** play as soon as the preloader is done, even if the element is outside the viewport (e.g. an inactive carousel slide) */
  immediate?: boolean;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

function afterPreloader(run: () => void): () => void {
  if (document.documentElement.dataset.preloaded === "1") {
    run();
    return () => {};
  }
  const onDone = () => run();
  window.addEventListener("jetsave:preloader-done", onDone, { once: true });
  return () => window.removeEventListener("jetsave:preloader-done", onDone);
}

export function Reveal({
  animation,
  delay = 0,
  duration = 2000,
  immediate = false,
  onceKey,
  replayKey = "",
  as: Tag = "div",
  className,
  style,
  children,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [playedFor, setPlayedFor] = useState<string | null>(null);
  const go = playedFor === replayKey;
  // once the animation ends its classes are dropped (the element is already in its final state), so a carousel that
  // clones the DOM node later does not restart the animation
  const [doneFor, setDoneFor] = useState<string | null>(null);
  const finished = doneFor === replayKey;
  const [already] = useState(() => (onceKey ? PLAYED.has(onceKey) : false));

  useEffect(() => {
    const el = ref.current;
    if (!el || already) return;
    // reduced motion is handled in CSS (.jet-rv is visible and .jet-an has no animation)
    let timer: number | undefined;
    let io: IntersectionObserver | undefined;
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      timer = window.setTimeout(() => {
        if (onceKey) PLAYED.add(onceKey);
        setPlayedFor(replayKey);
      }, delay);
    };
    const cancelWait = afterPreloader(() => {
      if (immediate) {
        start();
        return;
      }
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            io?.disconnect();
            start();
          }
        },
        { threshold: 0 },
      );
      io.observe(el);
    });
    return () => {
      cancelled = true;
      cancelWait();
      io?.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, [delay, immediate, onceKey, already, replayKey]);

  return (
    <Tag
      ref={ref}
      className={cn(already || finished ? null : go ? `jet-an jet-a-${animation}` : "jet-rv", className)}
      onAnimationEnd={(e: AnimationEvent<HTMLElement>) => {
        if (e.target === e.currentTarget && e.animationName.startsWith("jet-")) setDoneFor(replayKey);
      }}
      style={{ ...(go ? { animationDuration: `${duration}ms` } : null), ...style }}
    >
      {children}
    </Tag>
  );
}
