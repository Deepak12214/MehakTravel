"use client";

import { useState } from "react";
import { ExecutiveSearch } from "./ExecutiveSearch";
import { ContactModal } from "./ContactModal";
import { allExecutivesLabel, cityPopups, departmentPopups } from "@/data/contact";
import type { ContactPopup } from "@/data/contact";

const redBtn =
  "block w-full rounded-[10px] border border-jet-red bg-[#FFF5E0] px-[10px] py-[10px] text-center text-[16px] font-bold leading-none text-jet-red md:text-[18px] lg:text-[20px] transition-colors hover:bg-jet-red hover:text-white";
const greyBtn =
  "block w-full rounded-[30px] border border-[#79746A] bg-[#FFF5E0] px-[10px] py-[10px] text-center text-[16px] font-semibold leading-none text-jet-ink md:text-[18px] lg:text-[20px] transition-colors hover:border-jet-red hover:bg-jet-red hover:text-white";

/** The cream directory card: city/department buttons that open popups plus the executive search. */
export function ContactDirectory() {
  const [open, setOpen] = useState<ContactPopup | "executives" | null>(null);
  const close = () => setOpen(null);

  return (
    <>
      <div className="mx-auto flex w-full max-w-[1200px] flex-wrap gap-0 rounded-[20px] bg-[#FFF5E0] p-[10px] md:gap-10 md:py-[50px] md:pl-[45px] md:pr-[100px]">
        <div className="grid w-full grid-cols-1 content-start gap-[10px] md:w-[43.7%] md:grid-cols-2 md:gap-5 md:p-0">
          {cityPopups.map((p) => (
            <button key={p.id} type="button" className={redBtn} onClick={() => setOpen(p)}>
              {p.label}
            </button>
          ))}
        </div>
        <div className="flex w-full flex-col gap-[10px] md:w-[52%] md:gap-5">
          <button type="button" className={greyBtn} onClick={() => setOpen("executives")}>
            {allExecutivesLabel}
          </button>
          <div className="grid grid-cols-1 gap-[10px] md:grid-cols-2 md:gap-5">
            {departmentPopups.map((p) => (
              <button key={p.id} type="button" className={greyBtn} onClick={() => setOpen(p)}>
                {p.label}
              </button>
            ))}
          </div>
          <ExecutiveSearch />
        </div>
      </div>
      {open && <ContactModal popup={open} onClose={close} />}
    </>
  );
}
