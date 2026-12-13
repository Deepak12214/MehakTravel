import { authorisation } from "@/data/about";

/** Elementor image-carousel (5 slides, no navigation, 10px gap) with a caption tooltip on hover. */
export function FlagStrip() {
  return (
    <div className="mt-[50px] grid w-full max-w-[440px] grid-cols-5 items-center gap-[10px] md:mt-0">
      {authorisation.countries.map((c) => (
        <figure key={c.name} className="group relative pb-[50px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.src} alt={c.name} className="block w-full rounded-lg" />
          <figcaption className="absolute bottom-0 left-1/2 flex h-10 w-full -translate-x-1/2 items-center justify-center bg-[url('/sites/jetsave/uploads/2024/04/Group-48098085.svg')] bg-[length:100%_auto] bg-no-repeat px-0 py-[15px] text-center text-[10px] font-medium capitalize leading-[0.78] text-jet-ink opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100 md:py-5 md:text-[14px]">
            {c.name}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
