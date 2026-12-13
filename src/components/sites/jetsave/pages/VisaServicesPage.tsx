import { ServiceSection, type ServiceRowData } from "./visa/ServiceSection";
import { WhyServices } from "./visa/WhyServices";
import { FeatureStrip } from "./visa/FeatureStrip";
import { VisaSteps } from "./visa/VisaSteps";
import { PayNow } from "./visa/PayNow";
import { FeatureTimelyIcon, FeaturePassportIcon, FeatureRibbonIcon, FeatureSupportIcon } from "./visa/VisaIcons";
import { visaAccordionTitles, visaFeatures, visaHero, visaIntro, visaServices, visaWhy } from "@/data/visa-services";

const featureIcons = [FeaturePassportIcon, FeatureRibbonIcon, FeatureTimelyIcon, FeatureSupportIcon];

const rows: ServiceRowData[] = visaServices.rows.map((r, i) => ({
  title: r.title,
  text: r.text,
  headingWidth: r.headingWidth,
  accordionTitle: visaAccordionTitles[i],
}));

export function VisaServicesPage() {
  return (
    <>
      <section className="relative flex min-h-[450px] flex-col items-center justify-center gap-[30px] overflow-hidden rounded-b-[20px] bg-[url('/sites/jetsave/uploads/2024/05/Rectangle-1035.png')] bg-cover bg-center p-5 min-[768px]:min-h-[750px] min-[768px]:p-[10px]">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative mx-auto flex w-full max-w-[520px] flex-col items-center gap-[30px] text-center text-white [text-shadow:0_0_4px_rgba(0,0,0,0.25)]">
          <h2 className="text-[20px] font-medium leading-none min-[768px]:text-[22px] min-[1025px]:text-[24px]">
            {visaHero.eyebrow}
          </h2>
          <h2 className="text-[32px] font-semibold leading-none min-[768px]:text-[38px] min-[1025px]:text-[40px]">
            {visaHero.title}
          </h2>
          <h2 className="text-[20px] font-medium leading-none min-[768px]:text-[22px] min-[1025px]:text-[32px]">
            {visaHero.subtitle}
          </h2>
        </div>
      </section>

      <section className="bg-[url('/sites/jetsave/uploads/2024/03/Vector-11.svg')] bg-[length:50%_auto] bg-right bg-no-repeat min-[768px]:bg-auto">
        <div className="mx-auto my-20 flex w-full max-w-[1020px] flex-wrap min-[768px]:my-[130px]">
          <div className="order-2 w-full p-[10px] min-[768px]:order-none min-[768px]:w-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={visaIntro.image} alt="" width={833} height={414} className="block h-auto w-full" />
          </div>
          <div className="flex w-full flex-col gap-[30px] p-[10px] min-[768px]:w-1/2 min-[768px]:gap-10 min-[768px]:py-[10px] min-[768px]:pl-[100px] min-[768px]:pr-[10px]">
            <h2 className="pr-10 text-[32px] font-semibold leading-none min-[768px]:text-[38px] min-[1025px]:text-[40px]">
              {visaIntro.heading}
            </h2>
            <p className="m-0 text-[16px] font-medium leading-[1.3] text-[#4E4E4E] min-[768px]:text-[18px] min-[1025px]:text-[20px]">
              {visaIntro.text}
            </p>
          </div>
        </div>
      </section>

      <VisaSteps />
      <ServiceSection heading={visaServices.heading} rows={rows} popupId={visaServices.rows[0].popupId} />
      <WhyServices heading={visaWhy.heading} text={visaWhy.text} testimonials={visaWhy.testimonials} />
      <FeatureStrip
        items={visaFeatures.map((label, i) => {
          const Icon = featureIcons[i];
          return { label, icon: <Icon /> };
        })}
      />
      <PayNow />
    </>
  );
}
