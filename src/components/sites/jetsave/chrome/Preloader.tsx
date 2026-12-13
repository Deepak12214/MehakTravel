"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Full-screen white overlay with the animated Jetsave wordmark GIF (the source uses Elementor's page-transition
 * preloader). It covers the page on first load and on every click on an internal link: on the source the screen
 * goes white immediately, the next page loads, then the overlay fades out (~0.45s) and the new page's entrance
 * animations start. When it is done it marks the page as preloaded so those animations (`Reveal`) and the
 * auto-opening popup can begin.
 */
const HOLD_MS = 150;
const FADE_MS = 450;

type Phase = "show" | "fade" | "done";

const norm = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

export function Preloader() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("show");
  const timers = useRef<number[]>([]);
  const pendingNav = useRef(false);
  const lastPath = useRef(pathname);

  const clear = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const play = useCallback(() => {
    clear();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduce ? 300 : HOLD_MS;
    const fade = reduce ? 0 : FADE_MS;
    timers.current.push(window.setTimeout(() => setPhase("fade"), hold));
    timers.current.push(
      window.setTimeout(() => {
        setPhase("done");
        document.documentElement.dataset.preloaded = "1";
        window.dispatchEvent(new Event("jetsave:preloader-done"));
      }, hold + fade),
    );
  }, [clear]);

  // first load
  useEffect(() => {
    play();
    return clear;
  }, [play, clear]);

  // click on an internal link: cover the screen at once, then navigate
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto:|tel:|javascript:)/i.test(href)) return;
      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (norm(url.pathname) === norm(window.location.pathname)) return; // same page (hash / query only)
      e.preventDefault();
      clear();
      pendingNav.current = true;
      document.documentElement.dataset.preloaded = "0";
      setPhase("show");
      router.push(url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, clear]);

  // the new page is in: let the overlay fade out
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (pendingNav.current) {
      pendingNav.current = false;
      play();
    }
  }, [pathname, play]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[100000] flex items-center justify-center bg-white"
      style={{
        opacity: phase === "show" ? 1 : 0,
        transition: `opacity ${FADE_MS}ms ease-out`,
        pointerEvents: phase === "show" ? "auto" : "none",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/sites/jetsave/uploads/2024/03/IANUS_Jetsave_LogoAnimation01-copy.gif"
        alt=""
        width={1080}
        height={1080}
        className="h-auto w-[min(70vw,70vh,560px)]"
      />
    </div>
  );
}
