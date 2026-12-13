import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Signature Jetsave button: a pill with a small ornament (arc - plane - arc) above
 * and a small dotted diamond tail below.
 * CONTRACT (do not change props): href, children, variant, className, as button via `onClick`.
 * The chrome agent may refine the visuals but must keep these props.
 */
type Props = {
  href?: string;
  children: React.ReactNode;
  variant?: "red" | "white";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

/* Ornament art copied from the source hero buttons (Elementor icon widgets): plane between two arcs above, diamond with two dots below. */
function TopOrnament({ tone }: { tone: "dark" | "light" }) {
  const c = tone === "dark" ? "#2E2E2E" : "#FFFFFF";
  return (
    <svg aria-hidden width="206" height="28" viewBox="0 0 206 28" className="pointer-events-none absolute -top-[26px] left-1/2 max-w-none -translate-x-1/2" fill="none">
      <rect x="86.8359" y="9.56641" width="6.13197" height="6.13197" rx="0.245279" transform="rotate(-15 86.8359 9.56641)" fill={c} />
      <rect x="77.5" y="15.1016" width="6.13197" height="6.13197" rx="0.245279" transform="rotate(-30 77.5 15.1016)" fill={c} />
      <rect width="6.13197" height="6.13197" rx="0.245279" transform="matrix(-0.965926 -0.258819 -0.258819 0.965926 119.164 9.56641)" fill={c} />
      <rect width="6.13197" height="6.13197" rx="0.245279" transform="matrix(-0.866025 -0.5 -0.5 0.866025 128.5 15.1016)" fill={c} />
      <path d="M101.605 1.37224V5.21775L96.4219 9.276V10.7254L101.605 8.69625L102.181 13.914L100.741 15.3634V15.9431L103.044 15.3634L105.348 15.9431V15.3634L103.908 13.914L104.196 8.69625L109.667 10.7254V9.276L104.539 5.21775V1.37224L103.332 0H102.756L101.605 1.37224Z" fill={c} />
      <path d="M73.5 14.9995H23C16 14.6661 1.7 16.5995 0.5 26.9995" stroke={c} />
      <path d="M132.5 14.9995H183C190 14.6661 204.3 16.5995 205.5 26.9995" stroke={c} />
    </svg>
  );
}

function BottomTail({ tone }: { tone: "dark" | "light" }) {
  const c = tone === "dark" ? "#2E2E2E" : "#FFFFFF";
  return (
    <svg aria-hidden width="33" height="17" viewBox="0 0 33 17" className="pointer-events-none absolute -bottom-[17px] left-1/2 max-w-none -translate-x-1/2" fill="none">
      <rect width="6.13197" height="6.13197" rx="0.245279" transform="matrix(0.965926 0.258819 0.258819 -0.965926 0.5 5.92188)" fill={c} />
      <rect x="32.8203" y="5.92188" width="6.13197" height="6.13197" rx="0.245279" transform="rotate(165 32.8203 5.92188)" fill={c} />
      <path d="M16.6641 2L19.6641 9.5L16.6641 17L13.6641 9.5L16.6641 2Z" fill={c} />
    </svg>
  );
}

export function OrnamentButton({ href, children, variant = "red", className, onClick, type = "button" }: Props) {
  const pill = cn(
    "relative inline-flex items-center justify-center rounded-full px-8 py-[7px] text-[20px] leading-[1.2] transition-colors",
    variant === "red" ? "bg-jet-red text-white hover:bg-[#b81414]" : "bg-white text-jet-ink hover:bg-[#f4f4f4]",
  );
  const tone = variant === "red" ? "dark" : "dark";
  const inner = (
    <>
      <TopOrnament tone={tone} />
      <span className="relative">{children}</span>
      <BottomTail tone={tone} />
    </>
  );
  return (
    <span className={cn("relative inline-block", className)}>
      {href ? (
        <Link href={href} className={pill}>
          {inner}
        </Link>
      ) : (
        <button type={type} onClick={onClick} className={pill}>
          {inner}
        </button>
      )}
    </span>
  );
}
