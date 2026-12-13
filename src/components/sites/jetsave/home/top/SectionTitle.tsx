import { cn } from "@/lib/utils";
import { UPLOADS } from "@/data/home-top";

/** Cream heading box with the thin diamond frame (Group-9-1.svg) behind its centre. */
export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn("relative z-[1] bg-jet-cream bg-top bg-no-repeat py-[55px] text-center min-[768px]:py-[50px]", className)}
      style={{ backgroundImage: `url(${UPLOADS}/2024/03/Group-9-1.svg)`, backgroundSize: "70px auto" }}
    >
      <h2 className="m-0 text-[32px] font-semibold leading-none text-jet-ink max-[1024px]:min-[768px]:text-[38px] min-[1025px]:text-[40px]">
        {children}
      </h2>
    </div>
  );
}
