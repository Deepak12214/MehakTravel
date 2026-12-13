/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { MobileMenu } from "./MobileMenu";
import { ServicesMenu } from "./ServicesMenu";
import { Reveal } from "@/components/sites/jetsave/ui/Reveal";

const itemBase =
  "relative inline-flex items-center px-[5px] py-[5px] text-[20px] font-medium leading-none text-jet-ink transition-all duration-[400ms] ease-[ease] hover:font-bold hover:text-[#1E1E1E] md:px-[15px] md:text-[22px] lg:text-[24px]";

function BurgerPlaneIcon() {
  return (
    <svg aria-hidden xmlns="http://www.w3.org/2000/svg" width="50" height="35" viewBox="0 0 50 35" fill="none" className="h-[50px] w-auto">
      <path
        d="M20.9297 30.8714V26.6078H47.8677C49.045 26.6078 49.9995 27.5623 49.9995 28.7396V28.7396C49.9995 29.917 49.045 30.8714 47.8677 30.8714H20.9297ZM31.7636 20.2125V15.9489L47.8677 15.9489C49.045 15.9489 49.9995 16.9034 49.9995 18.0807V18.0807C49.9995 19.2581 49.045 20.2125 47.8677 20.2125L31.7636 20.2125ZM20.9297 9.55358V5.29001L47.8677 5.29001C49.045 5.29001 49.9995 6.24444 49.9995 7.42179V7.42179C49.9995 8.59914 49.045 9.55357 47.8677 9.55357L20.9297 9.55358Z"
        fill="#1E1E1E"
      />
      <path
        d="M11.3101 3.54191V11.6755L0 20.259V23.3245L11.3101 19.0328L12.5668 30.0687L9.42511 33.1342V34.3605L14.4518 33.1342L19.4786 34.3605V33.1342L16.3368 30.0687L16.9652 19.0328L28.9037 23.3245V20.259L17.7135 11.6755V3.54191L15.0802 0.639526H13.8235L11.3101 3.54191Z"
        fill="#DE1B1B"
      />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [navHidden, setNavHidden] = useState(false);
  const [memberOpen, setMemberOpen] = useState(true);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);

  const closeServices = useCallback(() => setServicesOpen(false), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Scroll behaviour from the source theme script: hide the pill on scroll down, show it on scroll up;
  // Member Login tab collapses to the plane icon after scrolling and expands on hover / scroll up.
  useEffect(() => {
    let last = 0;
    let ticking = false;
    const delta = 5;
    const update = () => {
      ticking = false;
      const st = window.scrollY;
      const barHeight = pillRef.current?.offsetHeight ?? 105;
      if (st > 100 && !hovering.current) setMemberOpen(false);
      if (Math.abs(last - st) <= delta) return;
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      if (st > last && st > barHeight) {
        if (desktop) setNavHidden(true);
        if (!hovering.current) setMemberOpen(false);
      } else if (st + window.innerHeight < document.documentElement.scrollHeight) {
        setNavHidden(false);
        setMemberOpen(true);
      }
      last = st;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="pointer-events-none relative z-[9999] bg-white px-5 md:fixed md:inset-x-0 md:top-0 md:overflow-hidden md:bg-transparent md:px-0 md:pb-5 md:pt-[30px]">
        <Reveal animation="fadeInDown" immediate replayKey={pathname}>
        <div
          ref={pillRef}
          className={`pointer-events-auto mx-auto flex w-full items-center justify-between bg-white md:w-[720px] md:justify-center md:pl-[32px] md:rounded-[60px] md:bg-[#FFFFFF66] md:shadow-[0_4px_10px_rgba(0,0,0,0.1)] md:backdrop-blur-[5px] md:transition-opacity ${
            navHidden ? "md:pointer-events-none md:opacity-0 md:duration-[400ms]" : "md:opacity-100 md:duration-200"
          }`}
        >
          {/* left nav (desktop / tablet) */}
          <nav aria-label="Menu" className="hidden items-center justify-end md:flex">
            <ul className="flex items-center font-jet-serif">
              <li>
                <Link href="/about-us/" className={itemBase}>
                  About us
                </Link>
              </li>
              <li className="flex items-center">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen(true)}
                  className={`${itemBase} ${servicesOpen ? "font-bold" : ""}`}
                >
                  Services
                </button>
                <span
                  aria-hidden
                  className="-ml-[10px] block h-[15px] w-[15px] bg-[url('/sites/jetsave/uploads/2024/03/arrow_back_ios.png')] bg-[length:15px_auto] bg-center bg-no-repeat"
                />
              </li>
            </ul>
          </nav>

          {/* mobile: menu button */}
          <div className="flex w-[65%] items-center md:hidden">
            <button type="button" aria-label="Menu" onClick={() => setMobileOpen(true)} className="flex items-center">
              <BurgerPlaneIcon />
            </button>
          </div>

          {/* logo */}
          <div className="w-[34%] py-[10px] md:ml-[18px] md:mr-[21px] md:w-[75px]">
            <Link href="/" aria-label="Jetsave">
              <img src="/sites/jetsave/uploads/2024/03/Group-1-1.svg" alt="" width={3886} height={1791} className="h-auto w-full" />
            </Link>
          </div>

          {/* right nav (desktop / tablet) */}
          <nav aria-label="Menu" className="hidden items-center md:flex">
            <ul className="flex items-center font-jet-serif">
              <li>
                <Link href="/visa-services/#visa_paynow" className={itemBase}>
                  Pay now
                </Link>
              </li>
              <li>
                <Link href="/contact-us/" className={itemBase}>
                  Contact us
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        </Reveal>
      </header>

      {/* Member Login tab: fixed top-right, slides to show only the plane when collapsed */}
      <div
        className="pointer-events-auto fixed top-[30px] z-[9999] hidden w-[200px] transition-all duration-500 ease-in-out md:block"
        style={{ right: memberOpen ? 0 : -130 }}
        onMouseEnter={() => {
          hovering.current = true;
          setMemberOpen(true);
        }}
        onMouseLeave={() => {
          hovering.current = false;
          setMemberOpen(false);
        }}
      >
        <a
          href="https://jetsave.in/login"
          target="_blank"
          rel="noopener noreferrer"
          id="jetsave_btn"
          className="group relative block overflow-hidden rounded-[2px_0_0_20px] bg-jet-red px-[22px] pb-[13px] pt-3 text-center font-jet-serif text-[18px] font-bold leading-none text-white lg:text-[20px]"
        >
          <span
            aria-hidden
            className="absolute bottom-0 left-0 h-full w-[37px] bg-[url('/sites/jetsave/uploads/2024/03/Vector-4.svg')] bg-no-repeat bg-[position:bottom_left] transition-all duration-300 ease-in-out group-hover:bottom-[10px] group-hover:left-[10px] group-hover:scale-[1.6]"
          />
          <span
            className="relative z-[1] inline-block whitespace-nowrap after:invisible after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-center after:scale-x-0 after:bg-white after:transition-all after:duration-300 group-hover:after:visible group-hover:after:scale-x-100"
            style={memberOpen ? undefined : { fontSize: 0, lineHeight: 0 }}
          >
            Member Login
          </span>
        </a>
      </div>

      <ServicesMenu open={servicesOpen} onClose={closeServices} />
      <MobileMenu open={mobileOpen} onClose={closeMobile} />
    </>
  );
}
