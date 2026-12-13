/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useEffect } from "react";

const items = [
  { href: "/about-us/", label: "About us" },
  { href: "/visa-services/", label: "Visa services" },
  { href: "/international-tours/", label: "International tours" },
  { href: "/visa-services/#visa_paynow", label: "Pay now" },
  { href: "/contact-us/", label: "Contact us" },
];

function ChevronRight() {
  return (
    <svg aria-hidden viewBox="0 0 320 512" className="h-[20px] w-[20px] fill-white" xmlns="http://www.w3.org/2000/svg">
      <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z" />
    </svg>
  );
}

/** Full-screen dark menu used on mobile (Elementor popup 1374). */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[10000] bg-black/80 md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="relative h-screen w-screen overflow-y-auto bg-[#121212] bg-[url('/sites/jetsave/uploads/2024/03/Vector-10-2.png')] bg-[position:bottom_right] bg-no-repeat px-5 pb-5 pt-[60px] font-jet-serif shadow-[2px_8px_23px_3px_rgba(0,0,0,0.2)]">
        <button type="button" aria-label="Close" onClick={onClose} className="absolute right-5 top-[105px] z-10 text-[30px] leading-none text-white">
          <svg aria-hidden viewBox="0 0 1000 1000" className="h-[30px] w-[30px] fill-white">
            <path d="M742 167L500 408 258 167C246 154 233 150 217 150 196 150 179 158 167 167 154 179 150 196 150 212 150 229 154 242 171 254L408 500 167 742C138 771 138 800 167 829 196 858 225 858 254 829L496 587 738 829C750 842 767 846 783 846 800 846 817 842 829 829 842 817 846 804 846 783 846 767 842 750 829 737L588 500 833 258C863 229 863 200 833 171 804 137 775 137 742 167Z" />
          </svg>
        </button>
        <div className="flex flex-col gap-[100px]">
          <Link href="/" onClick={onClose}>
            <img src="/sites/jetsave/uploads/2024/03/Group-48098138.svg" alt="Jetsave" className="w-full max-w-[170px]" />
          </Link>
          <div className="flex flex-col">
            <ul className="flex flex-col">
              {items.map((it, i) => (
                <li key={it.label} className={i === 0 ? "" : "mt-[10px]"} style={i === items.length - 1 ? undefined : { paddingBottom: 10 }}>
                  <Link href={it.href} onClick={onClose} className="flex flex-row-reverse items-center justify-end text-left text-[40px] font-semibold leading-none text-white md:text-[38px]">
                    <span className="pl-[10px] pt-[10px]">
                      <ChevronRight />
                    </span>
                    <span>{it.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-[40px] grid grid-cols-2 gap-x-[40px] text-[16px] font-normal leading-[1.3] text-white">
              <li>
                <Link href="/privacy-policy/" onClick={onClose}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-conditions/" onClick={onClose}>
                  T&amp;C
                </Link>
              </li>
            </ul>
            <a
              href="https://jetsavetours.net/memberlogin"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 block bg-jet-red bg-[url('/sites/jetsave/uploads/2024/03/Vector-4.png')] bg-[position:bottom_left] bg-no-repeat p-4 text-center text-[20px] font-semibold leading-none text-white"
            >
              Member login
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
