import { cn } from "@/lib/utils";

/**
 * Section title used all over the source site: serif title, a tall thin diamond outline
 * behind its middle, and an optional hairline running down from the diamond.
 * CONTRACT (do not change props): children, as, align, line, className.
 */
type Props = {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "center" | "left";
  /** hairline length below the diamond, in px (0 = none) */
  line?: number;
  className?: string;
};

export function DiamondHeading({ children, as: Tag = "h2", align = "center", line = 0, className }: Props) {
  return (
    <div className={cn("relative inline-block", align === "center" ? "text-center" : "text-left")}>
      <svg
        aria-hidden
        viewBox="0 0 70 140"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[140px] w-[70px] -translate-x-1/2 -translate-y-1/2"
        fill="none"
      >
        <path d="M0.167707 70L35 0.335408L69.8323 70L35 139.665L0.167707 70Z" stroke="#6E6E6E" strokeWidth="0.3" />
        <path d="M5.1677 70L35 10.3354L64.8323 70L35 129.665L5.1677 70Z" stroke="#6E6E6E" strokeWidth="0.3" />
      </svg>
      <Tag className={cn("relative text-[40px] font-semibold leading-[1.1] text-jet-ink", className)}>{children}</Tag>
      {line > 0 && (
        <span aria-hidden className="absolute left-1/2 top-[calc(50%+70px)] w-px -translate-x-1/2 bg-[#9A9A9A]" style={{ height: line }} />
      )}
    </div>
  );
}
