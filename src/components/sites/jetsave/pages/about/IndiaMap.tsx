import { hotspots, milestone } from "@/data/about";

function PlaneMarker() {
  return (
    <svg aria-hidden xmlns="http://www.w3.org/2000/svg" width="39" height="39" viewBox="0 0 39 39" fill="none" className="size-full">
      <circle cx="19.5" cy="19.5" r="10.5" fill="#DE1B1B" />
      <path d="M18.087 12.8771V16.7364L13 20.8091V22.2636L18.087 20.2273L18.6522 25.4636L17.2391 26.9182V27.5L19.5 26.9182L21.7609 27.5V26.9182L20.3478 25.4636L20.6304 20.2273L26 22.2636V20.8091L20.967 16.7364V12.8771L19.7826 11.5H19.2174L18.087 12.8771Z" fill="white" />
      <circle cx="19.5" cy="19.5" r="13.15" stroke="#DE1B1B" strokeWidth="0.7" />
      <circle cx="19.5" cy="19.5" r="16.3" stroke="#DE1B1B" strokeWidth="0.4" />
      <circle cx="19.5" cy="19.5" r="19.45" stroke="#DE1B1B" strokeWidth="0.1" />
    </svg>
  );
}

/** Elementor "hotspot" widget: the dotted India map with an airplane marker and hover tooltip per office. */
export function IndiaMap() {
  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={milestone.mapImage} alt="" width={500} height={563} className="block h-auto w-full" fetchPriority="high" />
      {hotspots.map((h) => (
        <div
          key={h.label}
          tabIndex={0}
          aria-label={`${h.title}. ${h.address}`}
          className="group absolute z-[1] size-5 outline-none hover:z-10 focus:z-10 md:size-10"
          style={{
            left: `${h.left}%`,
            [h.vertical]: `${h.y}%`,
            transform: `translate(-${h.left}%, ${h.vertical === "top" ? "-" : ""}${h.y}%)`,
          }}
        >
          <span aria-hidden className="jet-hotspot-pulse pointer-events-none absolute -inset-[5px] -z-10 rounded-full bg-[#DE1B1B]" />
          <PlaneMarker />
          <span className="sr-only">{h.label}</span>
          <div
            className="pointer-events-none absolute bottom-[calc(100%+5px)] left-1/2 w-[140px] max-w-[140px] -translate-x-1/2 bg-[url('/sites/jetsave/uploads/2024/03/Union-1.png')] bg-[length:100%_auto] bg-no-repeat px-2 py-3 text-center font-jet-serif text-xs leading-none text-[#4E4E4E] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100 md:px-[10px] md:py-[15px] md:text-[10px]"
          >
            <p className="mb-[10px] text-xs font-bold">{h.title}</p>
            <p>{h.address}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
