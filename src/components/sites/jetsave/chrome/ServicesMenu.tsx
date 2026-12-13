/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type Tab = { id: string; label: string; href: string; text: string };

const visaTabs: Tab[] = [
  { id: "visa-facilitation", label: "Visa Facilitation", href: "/visa-services/", text: "We simplify the visa process with expert facilitation for all countries with representation in India." },
  { id: "visa-attestation", label: "Attestation", href: "/visa-services/", text: "We specialise in document attestation & legalisation for global acceptance, covering commercial and non-commercial documents." },
  { id: "visa-meetassist", label: "Meet and Assist", href: "/visa-services/", text: "Expert team guides stress-free visa process, personalised assistance for seamless journey, from documentation to airport support." },
  { id: "visa-onlineform", label: "Online Visa Forms", href: "/visa-services/", text: "Jetsave India Tours offers seamless global travel with paperless visa process—online forms, efficient, user-friendly, tailored." },
  { id: "visa-onlinesupportimplant", label: "Onsite Support & Implant", href: "/visa-services/", text: "Get top-notch visa support with our Onsite Support & Implant service, offering skilled executives for efficient processes." },
  { id: "visa-indian", label: "Indian E-Visa", href: "/visa-services/", text: "Jetsave India Tours simplifies Indian travel with expert E-Visa facilitation for seamless online application, hassle-free journeys." },
  { id: "visa-reqirements", label: "Visa Requirements", href: "/visa-services/", text: "Just fill the below fields and we’ll email the visa requirements to you." },
  { id: "visa-paynow", label: "Pay Now", href: "/visa-services/#visa_paynow", text: "Click ‘Pay Now’ to access our trusted payment gateways for a seamless transaction and swift processing of your visa application." },
];

const tourTabs: Tab[] = [
  { id: "international-tourpackages", label: "International Tour Packages", href: "/international-tours/", text: "Explore tailor-made global adventures with meticulously designed tour packages, ensuring extraordinary journeys to diverse destinations." },
  { id: "international-sightseeing", label: "Sightseeing", href: "/international-tours/", text: "Jetsave India Tours offers immersive sightseeing, capturing iconic landmarks and hidden gems for unforgettable journeys." },
  { id: "international-airtickets", label: "Air tickets", href: "/international-tours/", text: "We ensure seamless travel, offering stress-free domestic and international flights with best ticket options." },
  { id: "international-hotels", label: "Hotels", href: "/international-tours/", text: "Jetsave India Tours offers curated luxury accommodations, ensuring a comfortable and unforgettable stay tailored to preferences." },
  { id: "international-train", label: "Train Tickets", href: "/international-tours/", text: "Jetsave India Tours offers hassle-free bookings for scenic rail journeys, adding nostalgic charm to travel." },
  { id: "international-cruise", label: "Cruise", href: "/international-tours/", text: "Our team offers extraordinary cruises, luxurious cabins, gourmet dining, redefining opulent travel on high seas." },
  { id: "international-travelinsurance", label: "Travel Insurance", href: "/international-tours/", text: "Secure international travel with our direct partnerships, providing tailored coverage for Embassies/Consulates requirements." },
];

type SectionProps = {
  title: string;
  href: string;
  caption: string;
  image: string;
  tabs: Tab[];
  active: string | null;
  onActive: (id: string) => void;
  onNavigate: () => void;
  capitalize?: boolean;
  first?: boolean;
};

function Section({ title, href, caption, image, tabs, active, onActive, onNavigate, capitalize, first }: SectionProps) {
  const current = tabs.find((t) => t.id === active);
  return (
    <>
      <h2 className={`font-jet-serif text-[40px] font-semibold leading-none text-white ${first ? "" : "mt-[10px]"}`}>
        <Link href={href} onClick={onNavigate}>
          {title}
        </Link>
      </h2>
      <div className="flex flex-wrap">
        <div className="flex w-[38%] flex-col">
          <p className="font-jet-serif text-[14px] font-normal leading-[1.3] text-[#F4F4F4] lg:text-[14px]">{caption}</p>
          <Link href={href} onClick={onNavigate}>
            <img src={image} alt="" className="mt-[10px] h-auto w-full max-w-[315px] rounded-[20px]" />
          </Link>
        </div>
        <ul className="w-[31%] self-start border-l border-white px-[50px] py-0 font-jet-serif">
          {tabs.map((t) => (
            <li key={t.id} className="py-[2.5px]" onMouseEnter={() => onActive(t.id)}>
              <Link
                href={t.href}
                onClick={onNavigate}
                onFocus={() => onActive(t.id)}
                className={`block text-[20px] font-bold leading-[1.3] text-white transition-colors duration-300 hover:text-jet-red ${capitalize ? "capitalize" : ""}`}
              >
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="w-[31%] self-stretch border-l border-white py-[10px] pl-[50px] pr-[10px]">
          {current && <p className="font-jet-serif text-[16px] font-medium italic leading-[1.5] text-white">{current.text}</p>}
        </div>
      </div>
    </>
  );
}

/** Desktop/tablet mega menu (Elementor popup 1354). Opens from the "Services" nav item. */
export function ServicesMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return open ? <ServicesMenuPanel onClose={onClose} /> : null;
}

function ServicesMenuPanel({ onClose }: { onClose: () => void }) {
  const [active, setActive] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  /** the source plays its entrance animation (fadeInDown, 1.2s) in reverse before the popup goes away */
  const requestClose = useCallback(() => {
    if (closeTimer.current !== undefined) return;
    setClosing(true);
    closeTimer.current = window.setTimeout(onClose, 1200);
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [requestClose]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <div
      className="fixed inset-0 z-[10000] hidden items-start justify-center md:flex"
      style={{ backgroundImage: "linear-gradient(180deg, #FFFFFF00 0%, #00000080 100%)" }}
      onClick={requestClose}
      role="presentation"
    >
      <div
        key={closing ? "out" : "in"}
        style={{ animation: `jet-fadeInDown 1200ms ease both ${closing ? "reverse" : "normal"}` }}
        role="dialog"
        aria-modal="true"
        aria-label="Services"
        onClick={(e) => e.stopPropagation()}
        className="mt-[95px] max-h-[calc(100vh-110px)] w-[min(1120px,calc(100vw-40px))] overflow-y-auto rounded-[20px] bg-[#000000E6] bg-[url('/sites/jetsave/uploads/2024/03/Vector-10.png')] bg-[position:bottom_right] bg-no-repeat px-[50px] py-[30px] backdrop-blur-[15px]"
      >
        <Section
          first
          title="Visa Services"
          href="/visa-services/"
          caption="Seamless journeys, hassle-free visas."
          image="/sites/jetsave/uploads/2024/05/Rectangle-1035.png"
          tabs={visaTabs}
          active={active}
          onActive={setActive}
          onNavigate={onClose}
        />
        <Section
          title="International Tours"
          href="/international-tours/"
          caption="International wonders, tailored for you."
          image="/sites/jetsave/uploads/2024/03/image-20.jpg"
          tabs={tourTabs}
          active={active}
          onActive={setActive}
          onNavigate={onClose}
          capitalize
        />
      </div>
    </div>
  );
}
