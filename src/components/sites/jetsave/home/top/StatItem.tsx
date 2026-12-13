"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { UPLOADS, type Stat } from "@/data/home-top";
import { useInView } from "./useInView";
import styles from "./home-top.module.css";

function useCountUp(target: number, run: boolean, duration = 2000) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 0.5 - Math.cos(p * Math.PI) / 2; // jQuery "swing"
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, duration]);
  return value;
}

type Props = { stat: Stat; delay: number; className: string };

export function StatItem({ stat, delay, className }: Props) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const value = useCountUp(stat.value, seen);
  return (
    <div
      ref={ref}
      className={cn("flex flex-col", seen ? styles.fadeInUp : styles.pending, className)}
      style={{ "--delay": `${delay}ms` } as React.CSSProperties}
    >
      <div
        className="flex flex-col-reverse justify-center bg-top bg-no-repeat py-[45px] min-[768px]:py-[38px]"
        style={{ backgroundImage: `url(${UPLOADS}/2024/03/Group-9-1.svg)`, backgroundSize: "70px auto" }}
      >
        <div className="flex items-center justify-center text-[22px] font-medium uppercase leading-none tracking-[1.2px] text-[#4E4E4E] max-[767px]:text-[16px] min-[1025px]:text-[24px]">
          {stat.title}
        </div>
        <div className="flex text-center text-[32px] font-semibold leading-none text-jet-ink min-[768px]:text-[38px] min-[1025px]:text-[40px]">
          <span className="flex-1 whitespace-pre text-center" aria-label={`${stat.value.toLocaleString("en-US")}${stat.suffix}`}>
            {value.toLocaleString("en-US")}
            {stat.suffix}
          </span>
        </div>
      </div>
      <div className="flex justify-center" aria-hidden>
        <svg width={stat.lineW} height={stat.lineH} viewBox={`0 0 ${stat.lineW} ${stat.lineH}`} fill="none">
          <defs>
            <linearGradient id={`jet-stat-line-${stat.lineId}`} x1="0" y1="0" x2="0" y2={stat.lineH} gradientUnits="userSpaceOnUse">
              <stop offset="0.639" stopColor="#6E6E6E" />
              <stop offset="0.946" stopColor="#6E6E6E" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line
            x1={stat.lineW / 2}
            y1="0"
            x2={stat.lineW / 2}
            y2={stat.lineH}
            stroke={`url(#jet-stat-line-${stat.lineId})`}
            strokeWidth="0.3"
          />
        </svg>
      </div>
    </div>
  );
}
