import { introLeft, introRight, introTitle, UPLOADS } from "@/data/home-top";
import { CtaPill } from "./top/CtaPill";
import { SectionTitle } from "./top/SectionTitle";

export function HomeIntro() {
  return (
    <section
      id="jetsave-intro"
      className="relative z-[1] flex flex-col bg-jet-cream pb-20 max-[767px]:pb-20"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-px bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-contain bg-no-repeat min-[768px]:block"
        style={{ backgroundImage: `url(${UPLOADS}/2024/04/Line-2-2.svg)`, backgroundPosition: "center 140px" }}
      />
      <SectionTitle className="max-[767px]:py-[53px]">{introTitle}</SectionTitle>
      <div className="relative z-[1] mx-auto flex w-full max-w-[1200px] flex-col p-[10px] min-[768px]:flex-row min-[768px]:justify-around min-[768px]:p-0">
        <div
          className="flex flex-col px-[10px] pt-[40px] pb-[10px] bg-no-repeat bg-[position:top_left] bg-[length:120px_auto] min-[768px]:w-1/2 min-[768px]:items-center min-[768px]:bg-[position:bottom_left] min-[768px]:bg-auto"
          style={{ backgroundImage: `url(${UPLOADS}/2024/03/Mask-group.png)` }}
        >
          <p className="relative m-0 w-full pb-[50px] text-[16px] font-medium leading-[1.2] text-jet-ink min-[768px]:w-[420px] min-[768px]:max-w-full min-[768px]:-translate-x-3 min-[768px]:pb-[85px] max-[1024px]:min-[768px]:text-[18px] min-[1025px]:text-[20px]">
            {introLeft}
          </p>
        </div>
        <div
          className="flex flex-col p-[10px] -mt-[50px] bg-no-repeat bg-[position:right_top_-50px] bg-[length:120px_auto] min-[768px]:mt-0 min-[768px]:w-1/2 min-[768px]:items-center min-[768px]:p-[40px] min-[768px]:bg-[position:right_top_-50px] min-[768px]:bg-auto"
          style={{ backgroundImage: `url(${UPLOADS}/2024/03/Mask-group.svg)` }}
        >
          <div className="w-full min-[768px]:w-[400px] min-[768px]:max-w-full">
            <p className="m-0 text-[16px] font-medium leading-[1.2] text-jet-ink max-[1024px]:min-[768px]:text-[18px] min-[1025px]:text-[20px]">
              {" "}
              {introRight}
            </p>
            <div className="mt-[60px] min-[768px]:w-[270px]">
              <CtaPill href="/international-tours/" tone="red" topGap="-mb-2">
                Learn more
              </CtaPill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
