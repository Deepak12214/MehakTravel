import { TourHero } from "./tours/TourHero";
import { TourStrip } from "./tours/TourStrip";
import { GlobalExperiences } from "./tours/GlobalExperiences";
import { ServiceSection } from "./visa/ServiceSection";
import { WhyServices } from "./visa/WhyServices";
import { FeatureStrip } from "./visa/FeatureStrip";
import { BestRatesIcon, CustomisedPackagesIcon, InstantTicketingIcon, RoundTheClockIcon } from "./tours/TourIcons";
import { tourServices, tourWhy } from "@/data/tours";

const icons = [InstantTicketingIcon, CustomisedPackagesIcon, BestRatesIcon, RoundTheClockIcon];

export function InternationalToursPage() {
  return (
    <>
      <TourHero />
      <TourStrip />
      <GlobalExperiences />
      <ServiceSection heading={tourServices.heading} rows={tourServices.rows} popupId={tourServices.popupId} />
      <WhyServices heading={tourWhy.heading} text={tourWhy.text} testimonials={tourWhy.testimonials} />
      <FeatureStrip
        bottomPad={190}
        items={tourWhy.features.map((label, i) => {
          const Icon = icons[i];
          return { label, icon: <Icon /> };
        })}
      />
    </>
  );
}
