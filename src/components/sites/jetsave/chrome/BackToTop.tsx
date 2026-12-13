"use client";

import { useEffect, useState } from "react";

/** Astra "scroll to top" square: #046bd2, 2.1em square (15px font), radius 2px, bottom-right, 300px threshold. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      id="ast-scroll-top"
      aria-label="Scroll to Top"
      onClick={toTop}
      className={`fixed bottom-[30px] right-[30px] z-[99] flex h-[2.1em] w-[2.1em] cursor-pointer items-center justify-center rounded-[2px] bg-[#046bd2] text-[15px] text-white transition-opacity duration-300 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <svg aria-hidden xmlns="http://www.w3.org/2000/svg" viewBox="57 35.171 26 16.043" className="w-[1em] rotate-180 fill-current">
        <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
      </svg>
    </button>
  );
}
