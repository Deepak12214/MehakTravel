import { IndiaMap } from "./about/IndiaMap";
import { FlagStrip } from "./about/FlagStrip";
import { SlideIn } from "./about/SlideIn";
import { TradeCarousel } from "./about/TradeCarousel";
import {
  aboutIntro,
  authorisation,
  milestone,
  missionRows,
  team,
  teamIntro,
  tradeAssociations,
} from "@/data/about";
import { cn } from "@/lib/utils";

const outline = "text-transparent [-webkit-text-stroke:0.6px_rgba(110,110,110,0.8)] max-md:[-webkit-text-stroke:0.3px_rgba(110,110,110,0.8)]";

export function AboutPage() {
  return (
    <div className="font-jet-serif text-[#4E4E4E]">
      {/* Intro */}
      <section className="mx-auto mb-[70px] mt-[100px] flex w-full max-w-[500px] flex-col gap-5 p-[10px] md:mt-[175px]">
        <h2 className="text-center text-[16px] font-semibold leading-[1.3] text-jet-red md:text-[18px] lg:text-[20px]">{aboutIntro.eyebrow}</h2>
        <h2 className="text-center text-[32px] font-semibold leading-none text-jet-ink md:text-[38px] lg:text-[40px]">{aboutIntro.title}</h2>
        <h2 className="text-center text-[20px] font-semibold leading-none text-jet-ink md:text-[22px] lg:text-[24px]">{aboutIntro.subtitle}</h2>
      </section>

      {/* Since 1989 */}
      <section className="relative mb-[70px] overflow-hidden">
        <SlideIn from="right" className="absolute -right-[35px] top-[355px] z-0 md:-right-10 md:top-[5px]">
          <h2 className={cn("text-[128px] font-bold leading-none md:text-[44px] lg:text-[180px]", outline)}>{milestone.year}</h2>
        </SlideIn>
        <div className="relative z-[1] mx-auto flex w-full max-w-[1020px] flex-wrap p-[10px]">
          <div className="flex w-full flex-col p-[10px] md:w-1/2">
            <IndiaMap />
          </div>
          <div className="flex w-full flex-col justify-center gap-[15px] p-[10px] pt-[55px] md:w-1/2 md:gap-10 md:py-[10px] md:pl-[90px] md:pr-0">
            <h1 className="text-[40px] font-semibold leading-none text-jet-red md:text-[44px] lg:text-[96px]">{milestone.since}</h1>
            <h2 className="text-[32px] font-semibold leading-none text-jet-ink md:text-[38px] lg:text-[40px]">{milestone.heading}</h2>
            <p className="text-[16px] font-medium leading-[1.3] md:text-[18px] lg:text-[20px]">{milestone.body}</p>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="bg-[url('/sites/jetsave/uploads/2024/04/Rectangle-1035.jpg')] bg-cover bg-center bg-no-repeat py-[100px] md:py-[135px]">
        {missionRows.map((row) => (
          <div key={row.title} className="group p-[10px] transition-all duration-500 ease-in-out hover:bg-[#121212] focus-within:bg-[#121212]">
            <div
              tabIndex={0}
              className={cn(
                "mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-center gap-[25px] border-t border-jet-ink outline-none",
                row.border === "both" && "border-b",
              )}
            >
              <h2 className="text-[48px] font-light uppercase leading-none text-[#1E1E1E] transition-colors group-hover:text-white group-focus-within:text-white md:text-[44px] lg:text-[96px]">
                {row.title}
              </h2>
              <div className="hidden w-full max-w-[490px] flex-col items-center text-center group-hover:flex group-focus-within:flex md:w-auto md:flex-row md:text-left">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={row.image}
                  alt=""
                  style={{ width: row.imageWidth }}
                  className={cn("mb-[25px] h-auto md:mb-0 md:mr-[25px]", row.rounded && "rounded-[54px]")}
                />
                <p className="text-[20px] font-medium leading-[1.3] text-white md:text-[18px] lg:text-[20px]">{row.text}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Our team (the whole block is hidden on every device in the source) */}
      <section className="hidden gap-[65px] bg-[url('/sites/jetsave/uploads/2024/03/Group-1000006663.png')] bg-cover bg-center px-[10px] pb-[100px] pt-20">
        <div className="mx-auto flex max-w-[500px] flex-col gap-5">
          <h2 className="text-center text-[20px] font-semibold leading-[1.3] text-jet-red">{teamIntro.eyebrow}</h2>
          <h2 className="text-center text-[40px] font-semibold leading-none text-jet-ink">{teamIntro.title}</h2>
          <h2 className="text-center text-[24px] font-semibold leading-none text-jet-ink">{teamIntro.subtitle}</h2>
        </div>
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 p-[10px] lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="p-[10px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.photo} alt={m.name} width={257} height={280} className="mb-[30px] h-auto w-full rounded-[20px] max-md:mb-[10px] max-md:rounded-xl" />
              <h3 className="mb-[10px] text-[20px] font-semibold leading-none text-jet-ink md:text-[22px] lg:text-[24px]">{m.name}</h3>
              <p className="text-[14px] font-semibold leading-[0.78] text-jet-muted lg:text-[16px]">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Authorisation + Trade associations */}
      <section className="relative overflow-x-clip bg-[url('/sites/jetsave/uploads/2024/03/Vector-10-1.svg')] bg-auto bg-[position:left_bottom] bg-no-repeat max-md:bg-[length:50%_auto] max-md:bg-[position:left_center]">
        <SlideIn from="left" className="pointer-events-none absolute -left-[15px] top-0 z-0 md:-left-[70px] md:top-[29px]">
          <h2 className={cn("text-[40px] font-bold leading-none md:text-[44px] lg:text-[180px]", outline)}>{authorisation.title}</h2>
        </SlideIn>
        <div className="relative z-[1] mx-auto w-full max-w-[1200px] p-[10px]">
          <div className="flex flex-wrap">
            <div className="flex w-full flex-col gap-0 p-[10px] md:mt-[100px] md:w-1/2 md:gap-5">
              <h2 className="text-[40px] font-bold leading-none text-jet-ink md:text-[44px] lg:text-[48px]">{authorisation.title}</h2>
              <p className="border-b border-jet-muted pb-[30px] pt-5 text-[16px] font-medium leading-[1.3] md:pr-[100px] md:text-[18px] lg:text-[20px] max-md:py-0 max-md:pr-0 max-md:pb-0 max-md:border-0">
                {authorisation.body}
              </p>
              <FlagStrip />
            </div>
            <div className="flex w-full flex-col gap-10 p-[10px] md:w-1/2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={authorisation.image} alt="" width={500} height={500} className="h-auto w-full max-w-[500px]" />
            </div>
          </div>
          <div className="mb-[120px] flex flex-wrap">
            <div className="flex w-full flex-col p-[10px] md:w-[45%]">
              <div className="flex flex-col gap-[30px] rounded-[20px] bg-[#FFF5E0] p-[22px] md:gap-[50px]">
                <h2 className="text-[32px] font-semibold leading-none text-jet-ink md:text-[38px] lg:text-[40px]">{tradeAssociations.title}</h2>
                <p className="text-[16px] font-medium leading-[1.3] md:text-[18px] lg:text-[20px]">{tradeAssociations.body}</p>
              </div>
            </div>
            <div className="relative mb-10 flex w-full min-w-0 flex-col justify-end p-[10px] after:pointer-events-none after:absolute after:bottom-0 after:right-0 after:z-[1] after:hidden after:h-[180px] after:w-[195px] after:bg-[linear-gradient(90deg,rgba(242,232,212,0)_0,#F2E8D4_100%)] md:w-[55%] md:after:block">
              <TradeCarousel />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
