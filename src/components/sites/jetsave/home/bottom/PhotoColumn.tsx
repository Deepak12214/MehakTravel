import { cn } from "@/lib/utils";

type Props = {
  slides: string[][];
  secondsPerSlide: number;
  reverse: boolean;
};

/**
 * One vertical auto-scrolling column of the newsletter photo grid. The source uses a Premium
 * Addons carousel (vertical, linear, no pause); here the slide track is doubled and translated by
 * 50% in a CSS loop. The viewport is exactly one slide tall (4 photos).
 */
export function PhotoColumn({ slides, secondsPerSlide, reverse }: Props) {
  const loop = [...slides, ...slides];
  return (
    <div className="h-[640px] overflow-hidden">
      <div
        className={cn("nl-col-track flex flex-col", reverse ? "nl-col-reverse" : "nl-col-forward")}
        style={{ animationDuration: `${secondsPerSlide * slides.length}s` }}
      >
        {loop.map((slide, i) => (
          <div key={i} className="flex flex-col gap-[15px] px-[10px] py-[10px]">
            {slide.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" width={630} height={420} loading="lazy" className="block aspect-[3/2] w-full rounded-[15px] object-cover" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
