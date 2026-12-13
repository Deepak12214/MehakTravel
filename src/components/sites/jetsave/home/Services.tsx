import Link from "next/link";
import { services, UPLOADS } from "@/data/home-top";
import { TopOrnament, TopOrnamentHover } from "./top/Ornaments";
import { SectionTitle } from "./top/SectionTitle";

export function HomeServices() {
  return (
    <section className="relative flex flex-col bg-jet-cream">
      <div
        className="relative mx-auto w-full max-w-[970px] bg-center bg-no-repeat px-[10px] pt-[20px] pb-[197px]"
        style={{ backgroundImage: `url(${UPLOADS}/2024/03/Group-1000006664.png)`, backgroundSize: "100% auto" }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute top-[50px] left-1/2 hidden h-[calc(100%-60px)] w-px -translate-x-1/2 bg-cover bg-center bg-no-repeat min-[768px]:block"
          style={{ backgroundImage: `url(${UPLOADS}/2024/04/Line-2-2.svg)` }}
        />
        <div className="relative flex flex-col px-[10px]">
          <SectionTitle>Our Services</SectionTitle>
          <div className="relative z-[1] grid grid-cols-1 min-[768px]:grid-cols-2">
            {services.map((s, i) => (
              <div
                key={s.title}
                className={`group flex w-full flex-col p-[10px] transition-all duration-500 ease-in-out min-[768px]:w-[370px] ${i === 1 ? "min-[768px]:ml-auto" : ""}`}
              >
                <div className="flex justify-center">
                  <TopOrnament className="block group-hover:hidden" />
                  <TopOrnamentHover className="relative hidden group-hover:block" />
                </div>
                <div
                  className="relative z-[1] -mt-[10px] flex min-h-[250px] flex-col rounded-[20px] bg-cover bg-center bg-no-repeat px-[10px] py-[30px] transition-all duration-300 before:absolute before:inset-0 before:rounded-[20px] before:bg-black before:opacity-30 before:content-[''] hover:-translate-y-[3px] hover:shadow-[15px_15px_0_0_#E9D19C] min-[768px]:min-h-[470px]"
                  style={{ backgroundImage: `url(${s.image})` }}
                >
                  <div className="relative grid grid-cols-1 items-end p-[10px] min-[768px]:grid-cols-2">
                    <h2 className="m-0 text-[32px] font-semibold leading-none text-white max-[1024px]:min-[768px]:text-[38px] min-[1025px]:text-[40px]">
                      {s.title}
                    </h2>
                    <div className="text-end opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${UPLOADS}/2024/04/arrow_outward.svg`} alt="" width={48} height={49} className="inline-block" />
                    </div>
                  </div>
                  <div className="relative mt-[50px] hidden p-[10px] opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100 min-[768px]:block">
                    <ul className="m-0 ml-5 list-disc text-[18px] font-medium capitalize italic leading-[1.5] tracking-[-0.38px] text-white min-[1025px]:text-[20px]">
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                  <Link href={s.href} aria-label={s.title} className="absolute inset-0 z-[2] rounded-[20px]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
