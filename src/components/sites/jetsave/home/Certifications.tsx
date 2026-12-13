"use client";

import { useState } from "react";
import { DiamondHeading } from "@/components/sites/jetsave/ui/DiamondHeading";
import { CertificateModal } from "@/components/sites/jetsave/home/bottom/CertificateModal";
import { certificates, homeAssets, type Certificate } from "@/data/home-bottom";
import { Reveal } from "@/components/sites/jetsave/ui/Reveal";


function CertCard({ cert, onOpen }: { cert: Certificate; onOpen: (c: Certificate) => void }) {
  return (
    <Reveal
      animation="fadeInUp"
      delay={cert.delay}
      className="group absolute left-[var(--l)] top-[var(--t)] w-[90px] md:left-[var(--ml)] md:top-[var(--mt)] md:w-[180px]"
      style={
        {
          "--l": cert.mobileLeft,
          "--t": `${cert.mobileTop}px`,
          "--ml": cert.left,
          "--mt": `${cert.top}px`,
        } as React.CSSProperties
      }
    >
      <div className="relative">
        <button type="button" aria-label="View certificate" onClick={() => onOpen(cert)} className="relative block w-[90px] cursor-pointer md:w-[180px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cert.thumb}
            alt=""
            width={180}
            height={230}
            className="block h-auto w-full rounded-[20px] transition-shadow duration-500 group-hover:shadow-[0_0_40px_5px_#E9D19C]"
          />
          <span className="pointer-events-none absolute left-1/2 top-[10px] block w-[53px] -translate-x-1/2 scale-[0.66] transition-all duration-500 ease-in-out group-hover:scale-100 md:top-[20px] md:w-[107px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={homeAssets.certOverlay} alt="" width={107} height={212} className="block h-auto w-full" />
            <span className="absolute left-0 top-1/2 w-full text-center font-jet-label text-[12px] font-bold leading-none text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:text-[24px] max-lg:md:text-[22px]">
              9001
            </span>
          </span>
        </button>
        <span
          aria-hidden
          className="ml-[44px] block w-px md:ml-[89px]"
          style={{ height: cert.lineHeight, background: "linear-gradient(to bottom, #4E4E4E 69.5%, rgba(110,110,110,0) 96.5%)" }}
        />
      </div>
    </Reveal>
  );
}

export function HomeCertifications() {
  const [open, setOpen] = useState<Certificate | null>(null);

  return (
    <section
      className="relative z-[1] -mt-[70px] bg-[length:100%_auto] bg-top bg-no-repeat px-[10px] pt-[10px] max-md:mt-0 max-md:bg-bottom max-md:bg-contain max-md:pb-[10px] md:min-h-[964px]"
      style={{ backgroundImage: `url(${homeAssets.certMountain})` }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[150px] h-[520px] w-px -translate-x-1/2 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${homeAssets.certLine})` }}
      />
      <div className="relative z-[1] mx-auto flex justify-center pb-[46px] pt-[32px] text-center">
        <DiamondHeading className="text-[40px] max-lg:text-[38px] max-md:text-[32px]">
          Our
          <br />
          Certifications
        </DiamondHeading>
      </div>

      <div className="relative z-[2] mx-auto h-[560px] w-full max-w-[1140px] md:mb-[200px] max-md:h-[480px]">
        {certificates.map((c) => (
          <CertCard key={c.popupId} cert={c} onOpen={setOpen} />
        ))}
      </div>

      <Reveal animation="fadeInUp" className="pointer-events-none absolute bottom-0 left-0 w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={homeAssets.certClouds} alt="" className="block w-full" />
      </Reveal>
      <CertificateModal certificate={open} onClose={() => setOpen(null)} />
    </section>
  );
}
