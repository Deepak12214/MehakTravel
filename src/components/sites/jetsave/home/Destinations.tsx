"use client";

import { useState } from "react";
import { DestinationCarousel } from "@/components/sites/jetsave/home/bottom/DestinationCarousel";
import { DestinationInfo } from "@/components/sites/jetsave/home/bottom/DestinationInfo";
import { VisaPopupModal } from "@/components/sites/jetsave/modals/VisaPopupModal";
import { bookNowPopupId, carouselDestinations, featuredDestination, homeAssets } from "@/data/home-bottom";

export function HomeDestinations() {
  const [open, setOpen] = useState(false);
  return (
    <section
      className="relative z-[2] bg-jet-cream bg-cover bg-top bg-no-repeat px-[10px] pb-[10px] pt-[50px] max-md:pt-0"
      style={{ backgroundImage: `url(${homeAssets.curvesDestinations})` }}
    >
      <div className="mx-auto flex max-w-[1180px] flex-col md:flex-row">
        <div className="w-full md:w-[40%]">
          <DestinationCarousel items={carouselDestinations} />
        </div>

        <div className="flex w-full flex-col md:w-[60%]">
          <div
            className="flex min-h-[333px] flex-col justify-end rounded-[20px] bg-cover bg-center bg-no-repeat p-[25px] max-md:mt-[10px] max-md:min-h-[250px] max-md:px-5 max-md:pb-[50px] max-md:pt-5 md:ml-[10px]"
            style={{ backgroundImage: `url(${featuredDestination.image})` }}
          >
            <DestinationInfo destination={featuredDestination} className="w-[215px]" />
          </div>
          <div className="-mt-[50px] ml-auto flex w-[270px] max-w-full flex-col items-stretch md:-mt-[55px] md:mr-[50px] max-md:mr-0">
            <svg aria-hidden viewBox="0 0 207 28" className="relative z-[1] mx-auto block h-auto w-[164px]" fill="none">
              <rect x="87.3359" y="9.56641" width="6.13197" height="6.13197" rx="0.245279" transform="rotate(-15 87.3359 9.56641)" fill="white" />
              <rect x="78" y="15.1016" width="6.13197" height="6.13197" rx="0.245279" transform="rotate(-30 78 15.1016)" fill="white" />
              <rect width="6.13197" height="6.13197" rx="0.245279" transform="matrix(-0.965926 -0.258819 -0.258819 0.965926 119.664 9.56641)" fill="white" />
              <rect width="6.13197" height="6.13197" rx="0.245279" transform="matrix(-0.866025 -0.5 -0.5 0.866025 129 15.1016)" fill="white" />
              <path d="M102.105 1.37224V5.21775L96.9219 9.276V10.7254L102.105 8.69625L102.681 13.914L101.241 15.3634V15.9431L103.544 15.3634L105.848 15.9431V15.3634L104.408 13.914L104.696 8.69625L110.167 10.7254V9.276L105.039 5.21775V1.37224L103.832 0H103.256L102.105 1.37224Z" fill="white" />
              <path d="M74 14.9995H23.5C16.5 14.6661 2.2 16.5995 1 26.9995" stroke="white" />
              <path d="M133 14.9995H183.5C190.5 14.6661 204.8 16.5995 206 26.9995" stroke="white" />
            </svg>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="-mt-[10px] w-full rounded-[30px] bg-jet-red px-[30px] py-3 text-[20px] font-semibold leading-none text-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-colors duration-500 hover:bg-jet-red"
            >
              Book now
            </button>
          </div>
        </div>
      </div>
      <VisaPopupModal popupId={bookNowPopupId} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
