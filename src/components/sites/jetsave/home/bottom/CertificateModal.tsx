"use client";

import { useEffect } from "react";
import type { Certificate } from "@/data/home-bottom";

/**
 * Lightbox for a certificate. Mirrors the Elementor popups 2262/2244/2266/2276: 500px wide dialog,
 * #D9D9D9 background, 20px radius, warm glow, 50% black backdrop.
 */
export function CertificateModal({ certificate, onClose }: { certificate: Certificate | null; onClose: () => void }) {
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [certificate, onClose]);

  if (!certificate) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ISO certificate"
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-[500px] max-w-full overflow-y-auto rounded-[20px] bg-[#D9D9D9] shadow-[0_0_40px_5px_#E9D19C]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 z-[1] flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[22px] leading-none text-jet-ink hover:bg-white"
        >
          &times;
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={certificate.full} alt="" width={certificate.fullWidth} height={certificate.fullHeight} className="block h-auto w-full rounded-[20px]" />
      </div>
    </div>
  );
}
