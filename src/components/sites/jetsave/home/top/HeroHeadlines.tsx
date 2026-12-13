"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { heroSlides, type HeroSlide } from "@/data/home-top";
import { Reveal } from "@/components/sites/jetsave/ui/Reveal";

function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={l}>
          {i > 0 && <br />}
          {l}
        </span>
      ))}
    </>
  );
}

/**
 * Each slide's three headings are Elementor fadeInUp (2s, delays 0 / 100 / 150ms). On the source every slide's
 * headings animate once right after the preloader, including the slide that is off-screen, and never replay
 * when the carousel moves on, so all of them are `immediate` and play a single time.
 */
function Slide({ slide }: { slide: HeroSlide }) {
  return (
    <div className="flex flex-col items-center">
      <Reveal animation="fadeInUp" immediate onceKey={`hero-${slide.last}-0`} className="relative z-[22]">
        <h2 className="m-0 text-center text-[20px] font-semibold uppercase leading-none tracking-[1.2px] text-black min-[768px]:text-[22px] min-[1025px]:text-[24px]">
          <Lines lines={slide.small} />
        </h2>
      </Reveal>
      <Reveal animation="fadeInUp" delay={100} immediate onceKey={`hero-${slide.last}-1`} className="relative z-[2] mt-10">
        <h2 className="m-0 text-center text-[40px] font-semibold leading-[0.9] tracking-[2.4px] text-white min-[768px]:text-[44px] min-[768px]:tracking-[6.4px] min-[1025px]:text-[128px]">
          <Lines lines={slide.big} />
        </h2>
      </Reveal>
      <Reveal animation="fadeInUp" delay={150} immediate onceKey={`hero-${slide.last}-2`} className="relative z-[3] mb-5">
        <h2 className="m-0 text-center text-[32px] font-semibold leading-none tracking-[1.6px] text-white min-[768px]:text-[44px] min-[768px]:tracking-[3.2px] min-[1025px]:text-[64px]">
          {slide.last}
        </h2>
      </Reveal>
    </div>
  );
}

export function HeroHeadlines() {
  return (
    <div className="relative z-10 w-full">
      <Swiper
        modules={[Autoplay]}
        loop
        speed={500}
        spaceBetween={10}
        slidesPerView={1}
        autoplay={{ delay: 5000, pauseOnMouseEnter: true, disableOnInteraction: true }}
        breakpoints={{
          768: { slidesPerView: 2, loop: false },
          1025: { slidesPerView: 1, loop: true },
        }}
        aria-label="Carousel"
      >
        {heroSlides.map((s) => (
          <SwiperSlide key={s.last}>
            <Slide slide={s} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
