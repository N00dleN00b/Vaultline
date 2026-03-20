import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ServicesSection from "@/components/ServicesSection";
import TargetSection from "@/components/TargetSection";
import PricingSection from "@/components/PricingSection";
import CMMCSection from "@/components/CMMCSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhySection from "@/components/WhySection";
import ResourcesSection from "@/components/ResourcesSection";
import ConsultationForm from "@/components/ConsultationForm";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <TargetSection />
      <PricingSection />
      <CMMCSection />
      <TestimonialsSection />
      <WhySection />
      <ResourcesSection />
      <ConsultationForm />
      <Footer />
    </>
  );
}
