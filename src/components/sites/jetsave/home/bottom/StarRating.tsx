import { cn } from "@/lib/utils";

const STAR_PATH =
  "M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z";

function Star({ fill, size, markedColor, unmarkedColor }: { fill: number; size: number; markedColor: string; unmarkedColor: string }) {
  const icon = (color: string) => (
    <svg aria-hidden viewBox="0 0 576 512" width={size} height={size} fill={color} className="block">
      <path d={STAR_PATH} />
    </svg>
  );
  return (
    <span className="relative inline-block leading-none" style={{ width: size, height: size }}>
      {icon(unmarkedColor)}
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
        {icon(markedColor)}
      </span>
    </span>
  );
}

type Props = {
  value: number;
  /** star size in px (Elementor --e-rating-icon-font-size) */
  size: number;
  gap?: number;
  vertical?: boolean;
  markedColor?: string;
  unmarkedColor?: string;
  className?: string;
};

/** Elementor "rating" widget: 5 stars, the last one partially filled (e.g. 4.5, 4.7). */
export function StarRating({ value, size, gap = 5, vertical = false, markedColor = "#F8A401", unmarkedColor = "#FFFFFF", className }: Props) {
  return (
    <div
      role="img"
      aria-label={`Rated ${value} out of 5`}
      className={cn("flex", vertical ? "flex-col" : "flex-row", className)}
      style={{ gap }}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} fill={Math.max(0, Math.min(1, value - i))} size={size} markedColor={markedColor} unmarkedColor={unmarkedColor} />
      ))}
    </div>
  );
}
