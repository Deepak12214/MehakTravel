import Link from "next/link";
import { cn } from "@/lib/utils";
import { BottomOrnament, BottomOrnamentHover, TopOrnament, TopOrnamentHover } from "./Ornaments";

type Props = {
  href: string;
  children: React.ReactNode;
  tone: "white" | "red";
  /** negative margin under the top ornament (source uses -8px / -5px) */
  topGap?: string;
  className?: string;
};

/** Home-page CTA: pill with ornament above/below; on hover it turns red and swaps to the wider ornaments. */
export function CtaPill({ href, children, tone, topGap = "-mb-2", className }: Props) {
  return (
    <Link href={href} className={cn("group flex flex-col items-stretch p-[10px] transition-all duration-500 ease-in-out", className)}>
      <span className={cn("flex justify-center group-hover:hidden", topGap)}>
        <TopOrnament />
      </span>
      <span className="relative top-[10px] -mb-[15px] hidden justify-center group-hover:flex">
        <TopOrnamentHover />
      </span>
      <span
        className={cn(
          "relative z-[1] rounded-[30px] px-[30px] py-[5px] text-center text-[16px] leading-[1.3] transition-colors duration-200 min-[768px]:text-[18px] min-[1025px]:text-[20px]",
          "group-hover:bg-jet-red group-hover:text-white group-hover:shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]",
          tone === "white" ? "bg-white text-jet-ink font-normal" : "bg-jet-red font-semibold text-white",
        )}
      >
        {children}
      </span>
      <span className="flex justify-center group-hover:hidden">
        <BottomOrnament />
      </span>
      <span className="relative bottom-2 mt-[10px] hidden justify-center group-hover:flex">
        <BottomOrnamentHover />
      </span>
    </Link>
  );
}
