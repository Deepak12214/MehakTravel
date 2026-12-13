import Link from "next/link";
import { legalNav } from "@/data/legal/legal-nav";
import type { LegalBlock, LegalDocument, LegalInline } from "@/data/legal/types";
import { cn } from "@/lib/utils";

// Elementor values (post-3.css / post-546.css / post-3866.css, kit post-6.css):
// section margin 175px/160px (<=767: 100px/80px), padding 20px (768-1024: 10px);
// content row 1040px; title column 75%; text column 700px (100% on tablet);
// sub-navigation column 25% with 2px #E9D19C left border (hidden <=767).
const HEADING = "text-[20px] font-medium leading-[1.3em] text-jet-ink";
const TEXT = "text-[16px] font-medium leading-[1.3em] text-[#4E4E4E] min-[768px]:text-[18px] min-[1025px]:text-[20px]";
// Measured on the live site at 1440px: title 48px/700, headings and text 20px on a 26px line, 20px gap, 50px after a list.

function Inline({ nodes }: { nodes: LegalInline[] }) {
  return nodes.map((node, i) => {
    switch (node.type) {
      case "text":
        return <span key={i}>{node.text}</span>;
      case "strong":
        return <strong key={i} className="font-bold">{node.text}</strong>;
      case "link":
        return (
          <a key={i} href={node.href} className="text-jet-red underline underline-offset-2">
            {node.text}
          </a>
        );
      case "br":
        return <br key={i} />;
    }
  });
}

function Block({ block, margins }: { block: LegalBlock; margins?: boolean }) {
  switch (block.type) {
    case "h":
      return <h2 className={cn(HEADING, margins && "my-[20px]")}>{block.text}</h2>;
    case "p":
      return (
        <p className={cn(TEXT, margins && "mb-[35px]")}>
          <Inline nodes={block.content} />
        </p>
      );
    case "ul":
    case "ol": {
      const ListTag = block.type;
      return (
        <ListTag className={cn(TEXT, "ml-[30px] mb-[30px]", block.type === "ul" ? "list-disc" : "list-decimal")}>
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline nodes={item} />
            </li>
          ))}
        </ListTag>
      );
    }
  }
}

function LegalNav({ activeSlug }: { activeSlug: string }) {
  return (
    <nav
      aria-label="Legal pages"
      className="hidden min-[768px]:sticky min-[768px]:top-[110px] min-[768px]:block min-[768px]:min-h-[200px] min-[768px]:w-[25%] min-[768px]:border-l-2 min-[768px]:border-solid min-[768px]:border-[#E9D19C] min-[768px]:p-[10px] min-[1025px]:pl-[40px] min-[1025px]:pr-0 min-[1025px]:pt-0"
    >
      <ul className="flex flex-col gap-[20px] min-[1025px]:max-w-[218px]">
        {legalNav.map((item) => {
          const path = new URL(item.href).pathname.replace(/\/$/, "");
          const active = path === `/${activeSlug}`;
          return (
            <li key={item.href}>
              <Link
                href={path}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group inline-flex items-start text-[16px] font-medium leading-[1.3em] underline transition-colors duration-500 min-[768px]:text-[18px] min-[1025px]:text-[20px]",
                  active ? "text-jet-red" : "text-jet-ink hover:text-jet-red",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn("mr-[8px] h-[24px] w-[2px] bg-jet-red", active ? "block" : "hidden group-hover:block")}
                />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * `margins`: the Refund page body is one rich-text block on the source, so its blocks space themselves with
 * margins (p 35px, list 30px, heading 20px above and below) instead of the flat 20px gap.
 */
export function LegalLayout({ doc, margins = false }: { doc: LegalDocument; margins?: boolean }) {
  return (
    <section
      className="bg-jet-cream bg-[url(/sites/jetsave/uploads/2024/03/Vector-39.png)] bg-[position:top_right] bg-no-repeat bg-[length:50%_auto] font-jet-serif max-[767px]:mt-[100px] max-[767px]:mb-[80px] max-[767px]:p-[20px] min-[768px]:mt-[175px] min-[768px]:mb-[160px] min-[768px]:bg-auto min-[768px]:p-[10px] min-[1025px]:mt-[265px] min-[1025px]:p-[20px]"
    >
      <div className="mx-auto w-full max-w-[1040px] min-[1025px]:pl-[10px]">
        <div className="flex flex-col min-[768px]:flex-row min-[768px]:items-start">
          <div className="flex w-full flex-col gap-[20px] min-[768px]:w-[75%]">
            <h2 className="text-[32px] font-bold leading-[1.3em] text-jet-red min-[768px]:text-[40px] min-[1025px]:text-[48px]">{doc.title}</h2>
            <div className={cn("flex w-full flex-col min-[1025px]:w-[700px]", !margins && "gap-[20px]")}>
              {doc.blocks.map((block, i) => (
                <Block key={i} block={block} margins={margins} />
              ))}
            </div>
          </div>
          <LegalNav activeSlug={doc.slug} />
        </div>
      </div>
    </section>
  );
}
