"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

type Testimonial = { name: string; text: string };

type Props = {
  heading: string;
  text: string;
  testimonials: readonly (readonly Testimonial[])[];
};

/** Cream block: vertical testimonial carousel card + "Why our services?" copy. */
export function WhyServices({ heading, text, testimonials }: Props) {
  return (
    <div
      className="relative z-[2] bg-jet-cream bg-[url('/sites/jetsave/uploads/2024/04/Group-48098134.svg')] bg-cover px-[10px] pb-[10px] pt-[70px] min-[768px]:pt-[140px]"
      style={{ backgroundPosition: "top 70% center" }}
    >
      <div className="mx-auto flex w-full max-w-[1140px] flex-wrap items-end">
        <div className="relative mt-[50px] w-full overflow-hidden rounded-[20px] bg-white p-5 shadow-[0_4px_10px_rgba(0,0,0,0.25)] min-[768px]:mt-0 min-[768px]:w-[67%] min-[768px]:py-[17px] min-[768px]:pl-7 min-[768px]:pr-[22px]">
          <Swiper
            direction="vertical"
            modules={[Autoplay]}
            slidesPerView={1}
            spaceBetween={20}
            speed={300}
            rewind
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{ 1025: { slidesPerView: 2 } }}
            className="!h-[230px] min-[768px]:!h-[300px] min-[1025px]:!h-[306px]"
          >
            {testimonials.map((slide, i) => (
              <SwiperSlide key={i} className="!h-auto">
                <div className="flex h-full gap-5">
                  {slide.map((t) => (
                    <div
                      key={t.name}
                      className="w-1/2 rounded-[15px] border border-[#E7EAEC] bg-[#FFF7E7] p-5"
                    >
                      <h3 className="mb-[10px] font-jet-sans text-[12px] font-semibold leading-none tracking-[0.28px] text-[#133240] min-[768px]:text-[44px] min-[1025px]:text-[14px]">
                        {t.name}
                      </h3>
                      <p className="m-0 font-jet-sans text-[10px] font-normal leading-[1.3] tracking-[0.2px] text-[#133240] min-[768px]:text-[18px] min-[1025px]:text-[10px]">
                        {t.text}
                      </p>
                    </div>
                  ))}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="pointer-events-none absolute bottom-0 left-0 z-[1] h-[130px] w-full bg-gradient-to-b from-[#D9D9D900] to-white" />
        </div>

        <div className="order-first flex w-full flex-col justify-center gap-[30px] p-[10px] min-[768px]:order-none min-[768px]:w-[33%] min-[768px]:gap-10 min-[768px]:pb-10 min-[768px]:pl-10 min-[768px]:pr-[10px] min-[768px]:pt-[10px]">
          <h2 className="text-[32px] font-semibold leading-none min-[768px]:text-[38px] min-[1025px]:text-[40px]">
            {heading}
          </h2>
          <p className="m-0 text-[16px] font-medium leading-[1.3] text-[#4E4E4E] min-[768px]:text-[18px] min-[1025px]:text-[20px]">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}
