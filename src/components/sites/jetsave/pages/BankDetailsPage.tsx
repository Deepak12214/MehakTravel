"use client";

import { useState } from "react";
import { bankDetails, type BankDetailRow } from "@/data/legal/bank-details";
import { VisaPopupModal } from "@/components/sites/jetsave/modals/VisaPopupModal";

// Source: "jetsave-bank-page" HTML widget. Card bg #F5EAD4, centred, top padding 95px
// clears the fixed header. Breakpoints from the widget's own CSS: <=600px and <=380px.
// Popup triggers: Elementor popup 2884 (UPI steps) and 1526 (Query form), opened by links.
function Rows({ rows }: { rows: readonly BankDetailRow[] }) {
  return (
    <div className="text-[17px] leading-[1.55] max-[600px]:text-[14px] max-[600px]:leading-[1.5] max-[380px]:text-[13px]">
      {rows.map((row) => (
        <div key={row.label} className="my-[2px] max-[600px]:my-[1px]">
          <strong className="font-bold">{row.label}</strong> {row.value}
        </div>
      ))}
    </div>
  );
}

const triggerClass =
  "cursor-pointer bg-transparent p-0 text-[20px] font-medium leading-[1.3em] text-jet-red underline underline-offset-2 max-[600px]:text-[16px]";

export function BankDetailsPage() {
  const [openPopup, setOpenPopup] = useState<"2884" | "1526" | null>(null);

  return (
    <section className="w-full bg-[#F5EAD4] px-[20px] pt-[95px] pb-[35px] text-center font-jet-serif max-[600px]:px-[10px] max-[600px]:pt-[80px] max-[600px]:pb-[25px]">
      <div className="mb-[18px] text-[32px] leading-[1.2] font-normal text-jet-ink max-[600px]:mb-[14px] max-[600px]:text-[25px] max-[380px]:text-[23px]">
        {bankDetails.title}
      </div>
      <Rows rows={bankDetails.rows} />
      <div className="mt-[28px] mb-[18px] text-[32px] leading-[1.2] font-normal text-jet-ink max-[600px]:mt-[22px] max-[600px]:mb-[14px] max-[600px]:text-[25px] max-[380px]:text-[23px]">
        {bankDetails.companyTitle}
      </div>
      <Rows rows={bankDetails.companyRows} />
      <div className="mt-[28px] flex flex-col items-center gap-[12px]">
        <button type="button" className={triggerClass} onClick={() => setOpenPopup("2884")}>
          Steps to pay to UPI QR Code
        </button>
        <button type="button" className={triggerClass} onClick={() => setOpenPopup("1526")}>
          Contact Us
        </button>
      </div>
      {openPopup && (
        <VisaPopupModal popupId={openPopup} open onClose={() => setOpenPopup(null)} />
      )}
    </section>
  );
}
