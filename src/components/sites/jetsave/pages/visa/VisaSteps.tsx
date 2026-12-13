import type { ReactNode } from "react";
import {
  NumberOne,
  NumberThree,
  NumberTwo,
  StepOneIcon,
  StepThreeIcon,
  StepTwoIcon,
} from "./VisaIcons";
import { visaSteps } from "@/data/visa-services";

function StepCard({ icon, number, label, minH }: { icon: ReactNode; number: ReactNode; label: string; minH?: boolean }) {
  return (
    <div
      className={`flex w-[235px] flex-col items-start gap-5 rounded-[20px] bg-jet-red px-5 pb-[9px] pt-5 shadow-[0_4px_15px_rgba(0,0,0,0.25)] min-[768px]:min-h-[250px] min-[768px]:w-[400px] min-[768px]:gap-[30px] ${
        minH ? "min-h-[250px] !pb-5 min-[768px]:gap-[25px]" : ""
      }`}
    >
      <div className="flex w-full items-start justify-between">
        <span className={`block min-[768px]:h-[120px] [&>svg]:h-full [&>svg]:w-auto ${minH ? "h-[143px] min-[768px]:!h-[146px]" : "h-[120px]"}`}>{icon}</span>
        <span className="block h-4 [&>svg]:h-full [&>svg]:w-auto">{number}</span>
      </div>
      <h2 className="text-[20px] font-semibold leading-none text-white min-[768px]:text-[22px] min-[1025px]:text-[32px]">
        {label}
      </h2>
    </div>
  );
}

/**
 * "Get Your Visas in Just 3 Steps": a pinned rounded photo banner that the three red step cards
 * scroll over (the source sticks the banner to the top for the whole block).
 */
export function VisaSteps() {
  const [one, two, three] = visaSteps.steps;
  return (
    <section className="relative z-0 flex flex-col bg-jet-cream after:absolute after:bottom-0 after:left-0 after:-z-[1] after:h-[85%] after:w-full after:bg-[#121212] after:content-['']">
      <div className="sticky top-0 flex min-h-[215px] items-center justify-center rounded-[400px] bg-[#121212] bg-[url('/sites/jetsave/uploads/2024/03/07321accd9801d8e1c105390e52154f0.jpg')] bg-cover bg-center px-[10px] min-[768px]:min-h-[700px]">
        <h2 className="mx-auto max-w-[980px] text-center text-[32px] font-medium uppercase leading-none text-white min-[768px]:text-[44px] min-[1025px]:text-[96px]">
          {visaSteps.heading}
        </h2>
      </div>

      <div className="relative z-[7] mx-auto mt-[30px] w-full max-w-[820px] px-[10px] min-[768px]:px-0">
        <StepCard icon={<StepOneIcon />} number={<NumberOne />} label={one} />
      </div>
      <div className="relative z-[2] mx-auto mt-[50px] flex w-full max-w-[820px] justify-end px-[10px] min-[768px]:mt-[120px] min-[768px]:px-0">
        <StepCard icon={<StepTwoIcon />} number={<NumberTwo />} label={two} />
      </div>
      <div className="relative z-[2] mx-auto mb-[10px] mt-[50px] min-[768px]:mb-[500px] flex w-full max-w-[420px] justify-center px-[10px] min-[768px]:mt-[120px] min-[768px]:px-0">
        <StepCard icon={<StepThreeIcon />} number={<NumberThree />} label={three} minH />
      </div>
    </section>
  );
}
