"use client";

import { useState } from "react";
import { VisaPopupModal } from "@/components/sites/jetsave/modals/VisaPopupModal";
import { visaPayNow } from "@/data/visa-services";
import { Reveal } from "@/components/sites/jetsave/ui/Reveal";


const pill =
  "pointer-events-none absolute -bottom-10 left-1/2 flex h-8 w-[135px] -translate-x-1/2 items-center justify-center bg-[url('/sites/jetsave/uploads/2024/04/Group-48098085-1.svg')] bg-contain bg-no-repeat px-[7px] py-[14px] text-[16px] font-medium leading-[1.3] text-jet-ink opacity-0 transition-all duration-500 group-hover:opacity-100 min-[768px]:text-[18px] min-[1025px]:text-[12px]";

/** Pay now block (id visa_paynow): payment gateway logos linking out, Google Pay opens the popup. */
export function PayNow() {
  const [popup, setPopup] = useState(false);


  return (
    <section
      id={visaPayNow.id}
      className="relative z-[2] overflow-x-clip bg-jet-cream px-0 pb-0 pt-0 min-[768px]:px-[10px] min-[768px]:pb-[140px] min-[768px]:pt-[240px]"
    >
      <div className="mx-auto flex w-full max-w-[980px] flex-wrap items-end justify-end">
        <div className="flex w-full flex-col gap-[30px] p-[10px] min-[768px]:w-1/2">
          <h2 className="text-[40px] font-bold leading-none min-[768px]:text-[44px] min-[1025px]:text-[48px]">
            {visaPayNow.heading}
          </h2>
          <p className="m-0 max-w-[380px] text-[16px] font-medium leading-[1.3] text-[#4E4E4E] min-[768px]:text-[18px] min-[1025px]:text-[20px]">
            {visaPayNow.text}
          </p>
        </div>
        <div className="mb-[10px] flex w-full flex-col justify-end p-[10px] min-[768px]:w-1/2">
          <div className="grid grid-cols-1 justify-items-center gap-5 min-[768px]:grid-cols-4 min-[768px]:justify-items-stretch">
            {visaPayNow.options.map((o) => (
              <figure key={o.key} className="group relative m-0 w-[105px] max-w-full min-[768px]:w-full">
                {o.href ? (
                  <a href={o.href} target="_blank" rel="noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={o.image} alt="" className="block w-full" width={107} height={74} />
                  </a>
                ) : (
                  <button type="button" onClick={() => setPopup(true)} className="block w-full cursor-pointer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={o.image} alt="Google Pay" className="block w-full" width={105} height={73} />
                  </button>
                )}
                <figcaption className={pill}>{o.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      <Reveal as="h2" animation="slideInLeft" className="pointer-events-none absolute left-[-55px] top-0 m-0 whitespace-nowrap text-[40px] font-bold leading-none text-transparent [-webkit-text-stroke:0.4px_rgba(110,110,110,0.8)] min-[768px]:top-[150px] min-[768px]:text-[44px] min-[1025px]:text-[180px]">
        {visaPayNow.outline}
      </Reveal>
      <VisaPopupModal popupId={visaPayNow.options[0].popupId ?? ""} open={popup} onClose={() => setPopup(false)} />
    </section>
  );
}
