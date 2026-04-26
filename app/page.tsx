import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ServicesOverview from "@/components/sections/ServicesOverview";
import FeaturedGallery from "@/components/sections/FeaturedGallery";
import WhyChooseDY from "@/components/sections/WhyChooseDY";
import Guarantees from "@/components/sections/Guarantees";
import EmergencyCTA from "@/components/sections/EmergencyCTA";
import Testimonials from "@/components/sections/Testimonials";
import PageCTA from "@/components/sections/PageCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <FeaturedGallery />
      <WhyChooseDY />
      <Guarantees />
      <EmergencyCTA />
      <Testimonials />
      <PageCTA
        heading="Get Your Free Quote Today"
        subheading="Brisbane & Gold Coast's premium licensed electrician. Residential, commercial, industrial — done right, on time."
      />
    </>
  );
}
