import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import TargetSection from "@/components/TargetSection";
import PricingSection from "@/components/PricingSection";
import CMMCSection from "@/components/CMMCSection";
import WhySection from "@/components/WhySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <TargetSection />
      <PricingSection />
      <CMMCSection />
      <WhySection />
      <CTASection />
      <Footer />
    </>
  );
}
