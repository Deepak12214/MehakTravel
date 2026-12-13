import { HomeHero } from "@/components/sites/jetsave/home/Hero";
import { HomeIntro } from "@/components/sites/jetsave/home/Intro";
import { HomeStats } from "@/components/sites/jetsave/home/Stats";
import { HomeServices } from "@/components/sites/jetsave/home/Services";
import { HomeCertifications } from "@/components/sites/jetsave/home/Certifications";
import { HomeDestinations } from "@/components/sites/jetsave/home/Destinations";
import { HomeTestimonials } from "@/components/sites/jetsave/home/Testimonials";
import { HomeNewsletter } from "@/components/sites/jetsave/home/Newsletter";
import { VisaAutoModal } from "@/components/sites/jetsave/modals/VisaAutoModal";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeStats />
      <HomeServices />
      <HomeCertifications />
      <HomeDestinations />
      <HomeTestimonials />
      <HomeNewsletter />
      <VisaAutoModal />
    </>
  );
}
