"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { tradeAssociations } from "@/data/about";

/** Continuous linear marquee: 5 slides, 60px gap (25px on mobile), speed 5000, no delay. */
export function TradeCarousel() {
  return (
    <Swiper
      modules={[Autoplay]}
      loop
      speed={5000}
      slidesPerView={5}
      spaceBetween={25}
      breakpoints={{ 768: { spaceBetween: 60 } }}
      autoplay={{ delay: 0, disableOnInteraction: false }}
      allowTouchMove={false}
      className="w-full [&_.swiper-wrapper]:!ease-linear"
    >
      {tradeAssociations.logos.map((logo) => (
        <SwiperSlide key={logo.alt} className="!flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.src} alt={logo.alt} className="max-h-[70px] w-full object-contain" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
