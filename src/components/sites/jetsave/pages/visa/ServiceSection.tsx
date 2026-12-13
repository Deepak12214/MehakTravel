"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { VisaPopupModal } from "@/components/sites/jetsave/modals/VisaPopupModal";

export type ServiceRowData = {
  title: readonly string[];
  accordionTitle: string;
  text: string;
  headingWidth: number;
  /** The source wraps this description in a <p>; the base theme gives <p> a 1.75em bottom margin. */
  paragraph?: boolean;
};

type Props = {
  heading: string;
  rows: readonly ServiceRowData[];
  popupId: string;
};

/** Dark rounded "Our ... Services" block: hover rows on tablet/desktop, accordion on mobile. */
export function ServiceSection({ heading, rows, popupId }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const [popup, setPopup] = useState(false);

  return (
    <div className="relative z-[3] bg-jet-cream">
      <div
        className="z-[2] flex flex-col overflow-hidden rounded-br-[200px] bg-[#121212] bg-[url('/sites/jetsave/uploads/2024/03/Vector-39-1.png')] bg-top-left bg-no-repeat pb-[225px] pt-[100px] min-[768px]:rounded-br-[400px]"
      >
        <div className="mx-auto w-full max-w-[1200px]">
          <h2 className="mb-5 text-[40px] font-light leading-none text-white min-[768px]:mb-[100px] max-[1024px]:min-[768px]:text-[44px] min-[1025px]:text-[64px]">
            {heading}
          </h2>
        </div>

        <div className="hidden min-[768px]:block">
          {rows.map((row, i) => (
            <div
              key={row.accordionTitle}
              className="group transition-colors duration-500 hover:bg-jet-red hover:bg-[url('/sites/jetsave/uploads/2024/04/Vector-40.svg')] hover:bg-right hover:bg-no-repeat"
            >
              <div
                className={`mx-auto flex w-full max-w-[1040px] justify-between border-t border-[#E9D19C] py-[30px] ${
                  i === rows.length - 1 ? "border-b" : ""
                }`}
              >
                <h2
                  className="shrink pl-5 text-[38px] font-semibold capitalize leading-none text-white group-hover:italic min-[1025px]:text-[40px]"
                  style={{ width: row.headingWidth, maxWidth: row.headingWidth }}
                >
                  {row.title.map((line, j) => (
                    <span key={line}>
                      {j > 0 ? <br /> : null}
                      {line}
                    </span>
                  ))}
                </h2>
                <p className={`${row.paragraph ? "mb-[1.75em]" : "mb-0"} mt-0 w-[580px] max-w-[580px] text-[18px] font-medium leading-[1.3] text-white group-hover:italic min-[1025px]:text-[20px]`}>
                  {row.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#E9D19C] min-[768px]:hidden">
          {rows.map((row, i) => {
            const isOpen = open === i;
            return (
              <div key={row.accordionTitle} className={isOpen ? "bg-jet-red" : ""}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`flex w-full items-center justify-between border-t border-[#E9D19C] px-5 pt-10 text-left text-[20px] font-medium leading-none text-white first:border-t-0 ${
                    isOpen ? "pb-[30px]" : "pb-10"
                  }`}
                >
                  <span>{row.accordionTitle}</span>
                  {isOpen ? <Minus size={15} aria-hidden /> : <Plus size={15} aria-hidden />}
                </button>
                {isOpen ? (
                  <div className="px-5 pb-10 text-white">
                    <p className="m-0 text-[16px] font-medium leading-[1.3]">{row.text}</p>
                    <div className="mt-5 text-right">
                      <button
                        type="button"
                        onClick={() => setPopup(true)}
                        className="text-[20px] font-bold italic leading-none text-[#FFD9BD] underline"
                      >
                        Know more...
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      <VisaPopupModal popupId={popupId} open={popup} onClose={() => setPopup(false)} />
    </div>
  );
}
