"use client";

import { useState } from "react";
import { VisaPopupModal } from "@/components/sites/jetsave/modals/VisaPopupModal";
import { tourGlobal } from "@/data/tours";

const corners: Record<string, string> = {
  tl: "rounded-tl-[20px]",
  tr: "rounded-tr-[20px]",
  bl: "rounded-bl-[20px]",
  br: "rounded-br-[20px]",
};

const cols = ["grid-cols-4", "grid-cols-3", "grid-cols-2"];

/** "Global Tour Experiences" destination mosaic (each card opens the visa popup, as the source does). */
export function GlobalExperiences() {
  const [open, setOpen] = useState(false);
  return (
    <section className="bg-[#121212] px-[10px] pb-[30px] pt-[10px]">
      <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-5">
        <h2 className="text-center text-[32px] font-semibold leading-none text-white min-[768px]:text-[38px] min-[1025px]:text-[40px]">
          {tourGlobal.heading}
        </h2>
        <p className="mx-auto m-0 mt-[10px] w-full max-w-[820px] px-5 text-center text-[16px] font-medium leading-[1.3] text-white min-[768px]:px-0 min-[768px]:text-[18px] min-[1025px]:text-[20px]">
          {tourGlobal.text}
        </p>
        <div className="flex flex-col gap-[3px] min-[768px]:mt-[13px] min-[768px]:gap-[6px]">
          {tourGlobal.rows.map((row, r) => (
            <div key={r} className={`grid gap-[3px] min-[768px]:gap-[6px] ${cols[r]}`}>
              {row.map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setOpen(true)}
                  aria-label={card.title}
                  className={`group relative block overflow-hidden text-left ${"corner" in card ? corners[card.corner] : ""}`}
                >
                  <span
                    role="img"
                    aria-label={card.alt}
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${card.image})` }}
                  />
                  <span className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-transparent" />
                  <span className="relative flex min-h-[77px] items-end p-2 min-[768px]:min-h-[193px] min-[768px]:p-5">
                    <span className="text-[9px] font-medium leading-none text-white [text-shadow:0_0_4px_rgba(0,0,0,0.25)] min-[768px]:text-[22px] min-[1025px]:text-[24px]">
                      {card.title}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <VisaPopupModal popupId={tourGlobal.popupId} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
