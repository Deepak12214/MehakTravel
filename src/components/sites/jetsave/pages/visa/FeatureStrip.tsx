import type { ReactNode } from "react";

type Props = { items: readonly { icon: ReactNode; label: string }[]; bottomPad?: number };

/** Four icon boxes: 4 across on desktop/tablet, 2 across on mobile. */
export function FeatureStrip({ items, bottomPad = 10 }: Props) {
  return (
    <div className="bg-jet-cream px-[10px] pt-5" style={{ paddingBottom: bottomPad }}>
      <div className="mx-auto grid w-full max-w-[1140px] grid-cols-2 gap-x-0 gap-y-5 min-[768px]:grid-cols-4 min-[768px]:gap-x-[100px]">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-5 p-[10px] text-center">
            <span className="block h-[92px] w-[92px] [&>svg]:h-full [&>svg]:w-full">{item.icon}</span>
            <h3 className="m-0 text-[16px] font-bold leading-[1.3] text-[#4E4E4E] min-[768px]:text-[18px] min-[1025px]:text-[20px]">
              {item.label}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
