import { tourStrip, type StripImage } from "@/data/tours";

const css = `
.tour-strip{--n:4;overflow:hidden}
@media (min-width:768px){.tour-strip{--n:2}}
@media (min-width:1025px){.tour-strip{--n:8}}
.tour-strip-track{display:flex;width:max-content;animation:tour-strip-scroll 50s linear infinite}
.tour-strip-slide{flex:none;width:calc(100vw / var(--n) - 10px);margin-right:10px}
@keyframes tour-strip-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.tour-strip-track{animation:none}}
`;

function radiusClass(r: StripImage["radius"]) {
  if (r === "top") return "rounded-t-[40px] rounded-b-[14px] min-[768px]:rounded-t-[70px] min-[768px]:rounded-b-[20px]";
  if (r === "bottom") return "rounded-t-[14px] rounded-b-[50px] min-[768px]:rounded-t-[20px] min-[768px]:rounded-b-[70px]";
  return "rounded-[14px] min-[768px]:rounded-[20px]";
}

/** Endless auto-scrolling photo strip (linear, 5s per slide, as the source carousel). */
export function TourStrip() {
  const slides = [...tourStrip, ...tourStrip];
  return (
    <section className="-mt-5 bg-[#121212] bg-[url('/sites/jetsave/uploads/2024/03/Group-1000006665-1.png')] bg-cover bg-center bg-no-repeat pb-[100px] pt-[150px] min-[768px]:pt-[100px]">
      <style>{css}</style>
      <div className="tour-strip" role="region" aria-label="Carousel">
        <div className="tour-strip-track">
          {slides.map((slide, i) => {
            const single = slide.images.length === 1 && slide.pt === 0;
            return (
              <div
                key={i}
                className={`tour-strip-slide flex flex-col gap-[10px] ${single ? "justify-center" : ""}`}
                style={{ paddingTop: slide.pt }}
                aria-hidden={i >= tourStrip.length}
              >
                {slide.images.map((img) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={img.src}
                    src={img.src}
                    alt=""
                    loading="lazy"
                    className={`h-[90px] w-full object-cover min-[768px]:h-[130px] ${radiusClass(img.radius)}`}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
