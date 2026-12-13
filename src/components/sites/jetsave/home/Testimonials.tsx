"use client";

import { useState } from "react";
import { DiamondHeading } from "@/components/sites/jetsave/ui/DiamondHeading";
import { VisaPopupModal } from "@/components/sites/jetsave/modals/VisaPopupModal";
import { StarRating } from "@/components/sites/jetsave/home/bottom/StarRating";
import { ReviewOrnament } from "@/components/sites/jetsave/home/bottom/ReviewOrnament";
import { homeAssets, leaveCommentPopupId, reviewSummary, reviews } from "@/data/home-bottom";

const GREY = "#D9D9D9";
const scrollbar =
  "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-[10px] [&::-webkit-scrollbar-track]:border [&::-webkit-scrollbar-track]:border-[#FFF2D8] [&::-webkit-scrollbar-track]:bg-[#FFF7E7] [&::-webkit-scrollbar-track]:shadow-[inset_0_0_2px_rgba(0,0,0,0.2)] [&::-webkit-scrollbar-thumb]:rounded-[4px] [&::-webkit-scrollbar-thumb]:bg-[#DE1B1B] [&::-webkit-scrollbar-thumb]:shadow-[0_4px_4px_rgba(0,0,0,0.25)]";

export function HomeTestimonials() {
  const [open, setOpen] = useState(false);
  return (
    <section
      className="relative mt-[18px] bg-cover bg-top bg-no-repeat px-[10px] pb-[10px]"
      style={{ backgroundImage: `url(${homeAssets.curvesTestimonials})` }}
    >
      <div className="mx-auto flex max-w-[1170px] flex-wrap md:flex-nowrap">
        {/* left: heading + hairline */}
        <div className="relative mt-0 w-full md:mt-[90px] md:w-1/4">
          <span
            aria-hidden
            className="absolute left-1/2 top-[10px] hidden w-px -translate-x-1/2 bg-[#6E6E6E]/60 md:block"
            style={{ height: "calc(100% + 170px)" }}
          />
          <div className="relative z-10 flex justify-center bg-jet-cream py-[30px] max-md:py-10">
            <DiamondHeading className="text-[40px] max-lg:text-[38px] max-md:text-[32px]">
              Our <br />
              Testimonials
            </DiamondHeading>
          </div>
        </div>

        {/* right: review card */}
        <div className="relative z-[2] mb-10 w-full md:mb-[113px] md:w-3/4">
          <ReviewOrnament className="relative z-[2] mx-auto block h-auto w-[584px] max-w-full max-md:w-[90%]" />
          <div className="relative -mt-[10px] overflow-hidden rounded-[20px] bg-white px-[68px] pb-0 pt-[50px] shadow-[0_4px_10px_rgba(0,0,0,0.25)] max-md:-mt-[5px] max-md:p-5">
            <h2 className="text-center text-[40px] font-semibold leading-none text-jet-ink max-lg:text-[38px] max-md:text-[32px]">
              Review scores and what our clients say about us
            </h2>
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="rounded-[30px] bg-jet-red px-[30px] py-[10px] text-[20px] font-semibold leading-none text-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#b81414] max-md:text-base"
              >
                Leave a comment
              </button>
            </div>

            {/* scores */}
            <div className="mx-auto mt-[37px] flex max-w-[636px] items-center gap-[15px]">
              <div className="flex w-[40%] items-center max-md:w-[40%]">
                <div className="w-[40px] max-md:w-[20%]">
                  <StarRating value={reviewSummary.average} size={28} vertical markedColor="#F8A401" unmarkedColor={GREY} className="max-md:scale-50 max-md:origin-top-left" />
                </div>
                <div className="flex flex-col items-center justify-center gap-[10px] max-md:items-start max-md:pt-[10px]">
                  <span className="font-jet-label text-[96px] font-semibold leading-none text-jet-ink max-lg:text-[44px] max-md:text-[36px] lg:text-[96px]">
                    {reviewSummary.average}
                  </span>
                  <span className="whitespace-nowrap text-[24px] font-medium leading-none text-jet-muted max-lg:text-[22px] max-md:text-[12px]">
                    {reviewSummary.count} Reviews
                  </span>
                </div>
              </div>
              <div className="grid w-[57%] grid-cols-4 max-md:w-[60%]">
                {reviewSummary.categories.map((c) => (
                  <div key={c.label} className="flex flex-col items-center gap-[15px] max-md:gap-2">
                    <div className="w-[30px] max-md:w-[10px]">
                      <StarRating value={c.score} size={23} vertical markedColor="#F8A401" unmarkedColor={GREY} className="max-md:scale-[0.43] max-md:origin-top-left" />
                    </div>
                    <span className="text-[16px] font-normal leading-[0.78] text-jet-muted max-lg:text-[14px] max-md:text-[10px]">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* review list */}
            <div className="relative mx-auto max-w-[720px]">
              <div className={`mt-[69px] max-h-[305px] overflow-y-auto pr-[30px] ${scrollbar}`}>
                <ul className="flex flex-wrap gap-[25px] pb-[70px]">
                  {reviews.map((r) => (
                    <li
                      key={r.name}
                      className="w-full max-w-[calc(50%-12.5px)] rounded-[14.042px] border-[0.939px] border-[#FFF2D8] bg-[#FFF7E7] p-5 max-md:max-w-full"
                    >
                      <cite className="block font-jet-sans text-[14px] font-semibold not-italic tracking-[0.28px] text-jet-ink">{r.name}</cite>
                      <p className="mt-[6px] font-jet-sans text-[10px] font-normal leading-[1.3] tracking-[0.2px] text-jet-muted">{r.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[70px] bg-gradient-to-b from-white/0 to-white" />
            </div>
          </div>
        </div>
      </div>
      <VisaPopupModal popupId={leaveCommentPopupId} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
