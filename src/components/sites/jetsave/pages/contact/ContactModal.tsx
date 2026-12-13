"use client";

import { useEffect } from "react";
import type { Block, ContactPopup } from "@/data/contact";
import { bankDetails, executiveRows } from "@/data/contact";
import { cn } from "@/lib/utils";

type Props = { popup: ContactPopup | "executives"; onClose: () => void };

function BlockView({ block }: { block: Block }) {
  return (
    <div className="flex flex-col gap-[7.5px]">
      {block.heading && <h2 className="text-[16px] font-bold leading-[1.3] text-jet-ink md:text-[18px] lg:text-[16px]">{block.heading}</h2>}
      {block.lines.map((l) => (
        <p key={l} className={cn("text-[14px] font-medium leading-[1.2] text-[#4E4E4E]", block.upper && "uppercase")}>
          {l}
        </p>
      ))}
    </div>
  );
}

function PopupBody({ popup }: { popup: ContactPopup }) {
  return (
    <div className="flex flex-col gap-5">
      {popup.rows.map((row, i) => (
        <div key={i} className="flex flex-wrap">
          <div className="flex w-full flex-col gap-[10px] p-[10px] md:w-[37%]">
            {row.c1?.map((b, k) =>
              b.heading && b.lines.length === 0 ? (
                <h2 key={k} className="text-[16px] font-bold leading-[1.3] text-jet-ink md:text-[18px] lg:text-[20px]">
                  {b.heading}
                </h2>
              ) : (
                <BlockView key={k} block={b} />
              ),
            )}
          </div>
          <div className="flex w-full flex-col gap-[15px] p-[10px] md:w-[32%]">
            {row.c2?.map((b, k) => (
              <BlockView key={k} block={b} />
            ))}
          </div>
          <div className="flex w-full flex-col gap-[7.5px] p-[10px] md:w-[31%]">
            {row.c3?.map((l) => (
              <a key={l.text} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-[14px] font-medium leading-[1.2] text-[#4E4E4E] underline">
                {l.text}
              </a>
            ))}
            {row.map && row.mapHref && (
              <a href={row.mapHref} target="_blank" rel="noreferrer" className="mt-[7.5px] text-[14px] font-bold leading-[0.78] text-jet-red underline">
                {row.map}
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function ExecutivesTable() {
  const cell = "border border-[#767676] p-2 text-center align-top text-[16px] font-medium leading-[1.8] text-[#111] md:text-[18px] lg:text-[20px]";
  return (
    <div>
      <h2 className="mb-4 pr-10 text-center text-[16px] font-bold leading-[1.3] text-jet-ink md:text-[18px] lg:text-[20px]">Contact Persons</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className={cn(cell, "w-1/2 font-bold")}>Name</th>
            <th className={cn(cell, "w-1/2 font-bold")}>Contact for</th>
          </tr>
        </thead>
        <tbody>
          {executiveRows.map((r) => (
            <tr key={r.lines[0]}>
              <td className={cell}>
                {r.lines.map((l) => (
                  <span key={l} className="block break-words">
                    {l}
                  </span>
                ))}
              </td>
              <td className={cell}>{r.contactFor}</td>
            </tr>
          ))}
          <tr>
            <td className={cell}>
              {bankDetails.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </td>
            <td className={cell} />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/** Replacement for the Elementor popups opened by the contact-page buttons. */
export function ContactModal({ popup, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const wide = popup === "executives";
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-2 md:p-4" onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={wide ? "Contact Persons" : popup.label}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-[10px] bg-[#FFF5E0] [scrollbar-width:none] md:rounded-[20px] [&::-webkit-scrollbar]:w-0",
          wide ? "p-[10px] md:p-[30px]" : "p-[10px] md:p-[55px]",
        )}
      >
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-3 z-10 text-[28px] leading-none text-jet-ink">
          &times;
        </button>
        {wide ? <ExecutivesTable /> : <PopupBody popup={popup} />}
      </div>
    </div>
  );
}
