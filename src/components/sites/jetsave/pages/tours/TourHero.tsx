import { tourHero } from "@/data/tours";

/** Full-viewport banner with the muted looping background video. */
export function TourHero() {
  return (
    <section
      className="relative z-[1] flex min-h-[450px] flex-col items-center justify-center gap-[30px] overflow-hidden rounded-b-[20px] bg-cover bg-center px-[10px] py-[10px] min-[1025px]:min-h-screen"
      style={{ backgroundImage: `url(${tourHero.poster})` }}
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={tourHero.video}
        poster={tourHero.poster}
        autoPlay
        muted
        loop
        playsInline
        role="presentation"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto flex w-full max-w-[560px] flex-col items-center gap-[30px] text-center text-white [text-shadow:0_0_4px_rgba(0,0,0,0.25)]">
        <h2 className="text-[20px] font-medium leading-none min-[768px]:text-[22px] min-[1025px]:text-[24px]">
          {tourHero.eyebrow}
        </h2>
        <h2 className="text-[32px] font-semibold leading-none min-[768px]:text-[38px] min-[1025px]:text-[40px]">
          {tourHero.title}
        </h2>
        <h2 className="text-[20px] font-medium leading-none min-[768px]:text-[22px] min-[1025px]:text-[32px]">
          {tourHero.subtitle}
        </h2>
      </div>
    </section>
  );
}
