import { stats, UPLOADS } from "@/data/home-top";
import { StatItem } from "./top/StatItem";
import { Reveal } from "@/components/sites/jetsave/ui/Reveal";

/* [delay ms, item classes]: desktop margins first, then the narrow mobile widths/offsets from the Elementor CSS. */
const layout = [
  { delay: 700, cls: "mt-[100px] max-[767px]:mt-[170px] max-[767px]:w-[105px]" },
  { delay: 500, cls: "mt-0 max-[767px]:mt-[55px] max-[767px]:-ml-[50px] max-[767px]:w-[140px]" },
  { delay: 750, cls: "mt-[100px] max-[767px]:mt-[175px] max-[767px]:-ml-[30px] max-[767px]:w-[130px]" },
  { delay: 0, cls: "-mt-10 max-[767px]:mt-0 max-[767px]:-ml-[90px] max-[767px]:w-[140px]" },
] as const;

export function HomeStats() {
  return (
    <section
      aria-label="Jetsave in numbers"
      className="relative min-h-[700px] overflow-hidden bg-[position:bottom_right] bg-[length:100%_auto] bg-no-repeat min-[768px]:min-h-[900px] min-[768px]:bg-[position:top_right] min-[768px]:bg-cover"
      style={{ backgroundImage: `url(${UPLOADS}/2024/04/Mask-group-1.png)` }}
    >
      <div className="relative z-[2] mx-auto flex w-full max-w-[1200px] flex-row max-[767px]:pl-[22px]">
        {[0, 2].map((start) => (
          <div key={start} className="w-1/2 min-[768px]:p-[10px]">
            <div className="grid grid-cols-2 min-[768px]:gap-[10px]">
              {stats.slice(start, start + 2).map((stat, i) => (
                <StatItem key={stat.title} stat={stat} delay={layout[start + i].delay} className={layout[start + i].cls} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <Reveal animation="fadeInUp" className="pointer-events-none absolute -bottom-0.5 left-0 z-[1] w-full max-w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${UPLOADS}/2024/04/Group-48098137.svg`} alt="" loading="lazy" decoding="async" className="block w-full max-w-full" />
      </Reveal>
    </section>
  );
}
