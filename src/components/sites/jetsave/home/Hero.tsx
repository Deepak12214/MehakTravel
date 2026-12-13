import { heroCtas, UPLOADS } from "@/data/home-top";
import { CtaPill } from "./top/CtaPill";
import { HeroHeadlines } from "./top/HeroHeadlines";
import { SeeMore } from "./top/SeeMore";
import { Reveal } from "@/components/sites/jetsave/ui/Reveal";

type Decor = {
  src: string;
  w: number;
  h: number;
  pos: string;
  anim: "slideInRight" | "slideInLeft" | "slideInDown";
  delay: number;
};

/* Floating cloud PNGs from the source, positioned per the Elementor CSS (desktop, then mobile overrides). */
const decor: Decor[] = [
  { src: "2024/04/8918181-2-1.png", w: 638, h: 358, pos: "top-[250px] -right-[140px] max-[767px]:right-0", anim: "slideInRight", delay: 0 },
  { src: "2024/04/8918181-6.png", w: 251, h: 141, pos: "top-[250px] right-1/4 max-[767px]:right-0", anim: "slideInDown", delay: 1000 },
  { src: "2024/04/8918181-5.png", w: 285, h: 193, pos: "top-[50px] left-[27%]", anim: "slideInDown", delay: 1000 },
  { src: "2024/04/8918181-7.png", w: 322, h: 266, pos: "top-[50px] -right-[100px] max-[767px]:right-0", anim: "slideInRight", delay: 1500 },
  { src: "2024/03/8918198-1.png", w: 736, h: 656, pos: "top-[91px] -left-[77px] max-[767px]:top-0", anim: "slideInLeft", delay: 0 },
  { src: "2024/04/8918198-2.png", w: 514, h: 558, pos: "top-0 -left-[150px]", anim: "slideInLeft", delay: 0 },
];

export function HomeHero() {
  return (
    <section
      aria-label="Jetsave hero"
      className="relative flex min-h-[50vh] flex-col overflow-hidden bg-center bg-cover bg-no-repeat px-[10px] pt-[100px] pb-[10px] min-[768px]:min-h-[915px] min-[768px]:pt-[150px] min-[768px]:pb-0"
      style={{ backgroundImage: `url(${UPLOADS}/2024/04/Image.png)` }}
    >
      {decor.map((d) => (
        <Reveal key={d.src} animation={d.anim} delay={d.delay} immediate className={`pointer-events-none absolute ${d.pos}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${UPLOADS}/${d.src}`} alt="" width={d.w} height={d.h} decoding="async" className="block max-w-none" />
        </Reveal>
      ))}

      {/* airplane: centred, rises into place */}
      <div className="pointer-events-none absolute bottom-[250px] left-1/2 z-[5] -ml-[76px] min-[768px]:bottom-[268px] max-[767px]:-ml-[38px] max-[767px]:w-[76px]">
        <Reveal animation="planeRise" delay={1200} immediate>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${UPLOADS}/2024/04/plane-1.png`} alt="" width={153} height={161} decoding="async" className="block h-auto max-w-full" />
        </Reveal>
      </div>

      <Reveal animation="fadeInUp" immediate className="pointer-events-none absolute bottom-0 left-0 z-[1] w-full max-w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${UPLOADS}/2024/04/Group-48098137.svg`} alt="" decoding="async" className="block w-full max-w-full" />
      </Reveal>

      <div className="relative z-[2] mx-auto flex w-full max-w-[960px] flex-col p-[10px]">
        <HeroHeadlines />
        <div className="mx-auto mt-[25px] flex w-full max-w-[811px] flex-col justify-between min-[768px]:flex-row min-[768px]:gap-x-[180px]">
          {heroCtas.map((c) => (
            <CtaPill key={c.href} href={c.href} tone="white" topGap={c.marginBottom} className="min-[768px]:flex-1">
              {c.label}
            </CtaPill>
          ))}
        </div>
        <SeeMore />
      </div>
    </section>
  );
}
