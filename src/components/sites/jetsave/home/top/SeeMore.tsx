"use client";

import styles from "./home-top.module.css";
import { UPLOADS } from "@/data/home-top";

/** "see more" label + animated chevron; scrolls to the intro section. */
export function SeeMore() {
  const go = (e: React.MouseEvent) => {
    const el = document.getElementById("jetsave-intro");
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  return (
    <div className="relative z-[2] mt-[50px] hidden flex-col items-center min-[768px]:flex">
      <h2 className="m-0 text-center font-jet-label text-[14px] font-semibold leading-[0.78] text-white">see more</h2>
      <a href="#jetsave-intro" onClick={go} aria-label="Scroll to next section" className="relative z-[2] mt-5 block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${UPLOADS}/2024/03/arrow_back_ios.png`} alt="" width={33} height={38} className={styles.wheel} />
      </a>
    </div>
  );
}
