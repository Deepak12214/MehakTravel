"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { visaPopups, type PopupBlock } from "@/data/visa-popups";
import { certificatePopups, upiPopup } from "@/data/popup-media";
import { QueryForm } from "@/components/sites/jetsave/pages/about/QueryForm";

/** CONTRACT: other pages import this. Props must not change. */
export function VisaPopupModal({
  popupId,
  open,
  onClose,
}: {
  popupId: string;
  open: boolean;
  onClose: () => void;
}) {
  const popup = visaPopups[popupId];
  const cert = certificatePopups[popupId];
  const isUpi = popupId === upiPopup.id;
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Scroll lock, Escape, focus trap, and focus return while open.
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === panelRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!open || (!popup && !cert && !isUpi)) return null;

  return (
    <div
      className={`jet-popup-overlay fixed inset-0 z-[20000] flex items-center justify-center ${cert ? "bg-black/50" : "bg-black/80"}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .jet-popup-overlay, .jet-popup-panel { animation: none !important; }
        }
      `}</style>
      {cert ? (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={cert.alt}
          tabIndex={-1}
          className="jet-popup-panel relative w-[500px] max-w-[calc(100vw-24px)] rounded-[20px] bg-[#D9D9D9] shadow-[0_0_40px_5px_#E9D19C] outline-none"
        >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 flex size-7 cursor-pointer items-center justify-center rounded-full bg-white/80 text-jet-ink hover:text-jet-red focus-visible:outline-2 focus-visible:outline-jet-red"
        >
          <X size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cert.src} alt={cert.alt} className="block w-full max-w-full rounded-[20px]" />
        </div>
      ) : isUpi ? (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          className="jet-popup-panel relative max-h-[calc(100dvh-24px)] w-[1104px] max-w-[calc(100vw-24px)] overflow-y-auto rounded-[20px] bg-jet-cream bg-[length:auto] bg-[position:bottom_right] bg-no-repeat p-[40px] shadow-[2px_8px_23px_3px_rgba(0,0,0,0.2)] outline-none max-[767px]:rounded-[10px] max-[767px]:p-[20px]"
          style={{ backgroundImage: `url(${upiPopup.background})` }}
        >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-[40px] right-[40px] z-10 flex size-6 cursor-pointer items-center justify-center text-jet-ink hover:text-jet-red focus-visible:outline-2 focus-visible:outline-jet-red max-[767px]:top-[10px] max-[767px]:right-[10px]"
        >
          <X size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
          <h2 id={titleId} className="pr-[50px] font-jet-serif text-[40px] leading-none font-semibold text-jet-red max-[1024px]:text-[38px] max-[767px]:text-[32px]">
            {upiPopup.title}
          </h2>
          <div className="mt-[24px] flex flex-wrap gap-y-[24px] max-[767px]:flex-col">
            <div className="w-[60%] max-[767px]:w-full">
              <ul className="list-disc pl-[1.2em] font-jet-serif text-[24px] leading-[1.3] font-semibold text-jet-ink max-[1024px]:text-[18px] max-[767px]:text-[16px]">
                {upiPopup.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="mt-[20px] font-jet-serif text-[24px] leading-[1.3] font-semibold text-jet-ink max-[1024px]:text-[18px] max-[767px]:text-[16px]">
                Merchant name : <strong>{upiPopup.merchantName}</strong>
                <br />
                Mobile number : <strong>{upiPopup.mobile}</strong>
              </p>
              <div className="mt-[20px] flex items-center gap-[5px]">
                {upiPopup.appLogos.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt="" className="h-auto w-[105px]" />
                ))}
              </div>
            </div>
            <div className="w-[38%] max-[767px]:w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={upiPopup.qr} alt="UPI QR code" className="h-auto w-full max-w-[321px]" />
            </div>
          </div>
          <div className="mt-[24px] flex items-center justify-center gap-[5px] font-jet-serif text-[24px] font-semibold text-[#4E4E4E] max-[1024px]:text-[18px] max-[767px]:text-[16px]">
            <span>Powered by</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={upiPopup.poweredBy} alt="" className="h-auto w-[97px]" />
          </div>
        </div>
      ) : (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          className="jet-popup-panel relative flex h-dvh w-[760px] max-w-full flex-col overflow-hidden rounded-[20px] bg-[#FFF5E0] outline-none max-[767px]:h-[calc(100dvh-24px)] max-[767px]:w-[calc(100vw-24px)] max-[767px]:rounded-[10px]"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-[40px] right-[40px] z-10 flex size-6 cursor-pointer items-center justify-center text-jet-ink hover:text-jet-red focus-visible:outline-2 focus-visible:outline-jet-red max-[767px]:top-[20px] max-[767px]:right-[20px]"
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <div className="flex-1 overflow-y-auto overscroll-contain px-[60px] py-[40px] max-[767px]:px-[10px] max-[767px]:py-[10px]">
            <h2
              id={titleId}
              className="max-w-[570px] pr-[50px] font-jet-serif text-[32px] leading-none font-semibold text-jet-red max-[767px]:text-[30px]"
            >
              {popup?.title}
            </h2>
            <div className="mt-[20px] flex flex-col gap-[20px] font-jet-serif text-[24px] leading-[1.3] font-medium text-jet-ink max-[1024px]:text-[18px] max-[767px]:text-[16px]">
              {popupId === "1526" ? <QueryForm /> : popup?.blocks.map((block, index) => renderBlock(block, index))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function renderBlock(block: PopupBlock, index: number): ReactNode {
  switch (block.type) {
    case "p":
      return <p key={index}>{block.text}</p>;
    case "h":
      return (
        <h3 key={index} className="font-semibold">
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul key={index} className="list-disc space-y-0 pl-[1.2em]">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={index} className="list-decimal space-y-0 pl-[1.4em]">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      );
  }
}
