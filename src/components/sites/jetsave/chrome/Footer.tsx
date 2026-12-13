/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import Link from "next/link";
import { PopupTrigger } from "./PopupTrigger";
import { FacebookIcon, InstagramIcon, PinIcon, XIcon, YoutubeIcon } from "./footer-icons";

const U = "/sites/jetsave/uploads/2024";

const rowOne = [
  { href: "/about-us/", label: "About" },
  { href: "/international-tours/", label: "International Tours" },
  { href: "/visa-services/", label: "Visa Services" },
  { href: "https://jetsavetours.net/memberlogin", label: "Login", external: true },
];
const rowTwo = [
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms-conditions/", label: "T&C" },
  { href: "/refund-policy/", label: "Refund and Cancellation policy" },
];

/** [file, max width px] from the Elementor footer CSS (all 30px tall, object-fit contain, multiply blend). */
const logos: ReadonlyArray<[string, number | null]> = [
  [`${U}/03/iaai.svg`, 30],
  [`${U}/04/ADTOI.svg`, 50],
  [`${U}/04/image-21.svg`, 32],
  [`${U}/04/etaa.svg`, 30],
  [`${U}/04/tafi.svg`, 34],
  [`${U}/04/iata.svg`, 48],
  [`${U}/04/taai.svg`, 60],
  [`${U}/04/otoai.svg`, 81],
  [`${U}/04/skal.svg`, 34],
  [`${U}/03/Incredible-India.png`, 160],
  [`${U}/03/image-13.svg`, null],
  [`${U}/03/image-11.svg`, null],
];

function FooterLinkRow({ items, className }: { items: ReadonlyArray<{ href: string; label: string; external?: boolean }>; className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center justify-center gap-x-4 text-[14px] text-black md:text-[16px] ${className ?? ""}`}>
      {items.map((it) => (
        <li key={it.label} className="leading-[1.3]">
          {it.external ? (
            <a href={it.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#EF3A3A]">
              {it.label}
            </a>
          ) : (
            <Link href={it.href} className="transition-colors hover:text-[#EF3A3A]">
              {it.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="relative z-[3] bg-jet-cream px-5 pb-6 font-jet-serif text-jet-ink md:px-[10px]">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col items-stretch gap-5 border-b border-[#6E6E6E80] pb-5 md:mx-auto md:max-w-[880px] md:gap-[35px] md:pb-[50px]">
          <div className="flex flex-wrap items-center justify-center text-center">
            <h2 className="mr-[10px] text-[32px] font-semibold leading-none md:text-[38px] lg:text-[40px]">Have any questions?</h2>
            <h2 className="text-[32px] font-semibold leading-none md:text-[38px] lg:text-[40px]">
              <PopupTrigger popupId="1526" className="cursor-pointer italic text-[#EF3A3A] underline">
                Contact Us
              </PopupTrigger>
            </h2>
          </div>

          <ul className="flex justify-center">
            <li>
              <a
                href="https://maps.app.goo.gl/E1JkVnKvKKbv6BJK8"
                className="flex items-center text-[14px] font-light leading-[1.5] text-black transition-colors hover:text-[#EF3A3A] md:text-[16px] md:leading-[0.78]"
              >
                <PinIcon className="mr-0 h-6 w-6 shrink-0" />
                <span>30/28, IIIrd Floor, Above Bandhan Bank, East Patel Nagar, New Delhi, Delhi 110008</span>
              </a>
            </li>
          </ul>

          <FooterLinkRow items={rowOne} className="md:leading-[1.5]" />
          <FooterLinkRow items={rowTwo} />

          <ul className="flex items-center justify-center gap-[15px]" aria-label="Social media">
            <li>
              <XIcon className="h-[30px] w-[30px]" />
            </li>
            <li className="scale-[1.3]">
              <YoutubeIcon className="h-[30px] w-[30px]" />
            </li>
            <li>
              <FacebookIcon className="h-[30px] w-[30px]" />
            </li>
            <li>
              <InstagramIcon className="h-[30px] w-[30px]" />
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-[30px] pt-[30px]">
          <div className="flex flex-col items-center justify-between gap-[10px] md:flex-row md:gap-[30px]">
            <div className="flex flex-wrap items-center justify-center gap-x-[13px] gap-y-5 md:max-w-[640px] md:justify-start md:gap-y-[16px]">
              {logos.map(([src, max], i) => (
                <Fragment key={src}>
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="h-[25px] object-contain mix-blend-multiply md:h-[30px]"
                    style={max ? { maxWidth: max } : undefined}
                  />
                  {/* the source wraps its second row of logos after the ninth */}
                  {i === 8 ? <span aria-hidden className="hidden basis-full md:block" /> : null}
                </Fragment>
              ))}
            </div>

            <div className="flex items-center justify-start gap-[5px] md:justify-end md:gap-[10px]">
              <span className="inline-flex items-center text-[16px] font-light leading-[0.78] text-[#4E4E4E] after:ml-[5px] after:mr-[5px] after:inline-flex after:h-8 after:w-px after:bg-[#4E4E4E80] md:after:ml-[15px]">
                We accept
              </span>
              <PopupTrigger popupId="2884" ariaLabel="Google Pay" className="cursor-pointer">
                <img src={`${U}/03/GooglePay.svg`} alt="" width={52} height={36} />
              </PopupTrigger>
              <a href="https://pages.razorpay.com/pl_GP6VVsFxTEhgmj/view" target="_blank" rel="noopener noreferrer">
                <img
                  src="/sites/jetsave/uploads/thumbs/American-Express-Logo-PNG-Background-1-r34gq47z4e4ly6xoxksd35r76oza21b17rmgv4m5f8.png"
                  alt="American-Express-Logo-PNG-Background"
                  title="American-Express-Logo-PNG-Background"
                  width={300}
                  height={50}
                  loading="lazy"
                  className="h-[50px] w-auto max-w-[300px]"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-[10px] pb-[10px] md:flex-row md:gap-[30px]">
            <span className="font-['Open_Sans',sans-serif] text-[14px] font-light leading-[0.78] text-black md:text-[16px]">
              © 2024 Jetsave. All Rights Reserved
            </span>
            <img src={`${U}/03/Artboard-3website-footer-MM-1.svg`} alt="" width={260} height={31} loading="lazy" className="h-[31px] w-[260px]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
