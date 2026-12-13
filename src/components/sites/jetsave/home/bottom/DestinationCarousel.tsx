"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Destination } from "@/data/home-bottom";
import { DestinationInfo } from "@/components/sites/jetsave/home/bottom/DestinationInfo";

const AUTOPLAY_MS = 5000;
const SPEED_MS = 300;

/**
 * Premium Addons carousel: vertical, one slide per view, infinite, autoplay 5000ms, 300ms slide,
 * pause on hover, dots only (bottom right, vertical, active dot red and larger).
 */
export function DestinationCarousel({ items }: { items: Destination[] }) {
  const n = items.length;
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const hovered = useRef(false);

  const next = useCallback(() => {
    setAnimate(true);
    setIndex((i) => (i >= n ? i : i + 1));
  }, [n]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!hovered.current) next();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [next]);

  // After sliding onto the cloned first slide, jump back to the real one without animating.
  useEffect(() => {
    if (index !== n) return;
    const t = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, SPEED_MS + 20);
    return () => window.clearTimeout(t);
  }, [index, n]);

  const slides = [...items, items[0]];
  const active = index % n;

  return (
    <div
      className="relative h-[500px] overflow-hidden rounded-[20px] max-md:h-[400px]"
      onMouseEnter={() => (hovered.current = true)}
      onMouseLeave={() => (hovered.current = false)}
    >
      <div
        className="will-change-transform"
        style={{
          transform: `translateY(-${(index * 100) / slides.length}%)`,
          transition: animate ? `transform ${SPEED_MS}ms linear` : "none",
        }}
      >
        {slides.map((d, i) => (
          <div
            key={i}
            aria-hidden={i !== active}
            className="flex h-[500px] flex-col justify-end bg-cover bg-center bg-no-repeat p-[25px] max-md:h-[400px]"
            style={{ backgroundImage: `url(${d.image})` }}
          >
            <DestinationInfo destination={d} />
          </div>
        ))}
      </div>
      <div className="absolute bottom-[29px] right-[29px] z-[2] rounded-[20px] p-[10px]">
        <span aria-hidden className="absolute inset-0 rounded-[20px] bg-black/40 blur-[30px]" />
        <ul className="relative m-0 flex list-none flex-col items-center justify-center gap-[10px] p-0">
        {items.map((d, i) => (
          <li key={d.city} className="flex h-[14px] w-[14px] items-center justify-center">
            <button
              type="button"
              aria-label={`Show ${d.city}`}
              onClick={() => {
                setAnimate(true);
                setIndex(i);
              }}
              className={cn("block rounded-full transition-all", i === active ? "h-[14px] w-[14px] bg-jet-red" : "h-2 w-2 bg-white")}
            />
          </li>
        ))}
        </ul>
      </div>
    </div>
  );
}
