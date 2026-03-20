import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ServicesSection from "@/components/ServicesSection";
import TargetSection from "@/components/TargetSection";
import DemoSection from "@/components/DemoSection";
import PricingSection from "@/components/PricingSection";
import CMMCSection from "@/components/CMMCSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhySection from "@/components/WhySection";
import AboutSection from "@/components/AboutSection";
import ResourcesSection from "@/components/ResourcesSection";
import FAQSection from "@/components/FAQSection";
import CareersSection from "@/components/CareersSection";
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
      <DemoSection />
      <PricingSection />
      <CMMCSection />
      <TestimonialsSection />
      <WhySection />
      <AboutSection />
      <ResourcesSection />
      <FAQSection />
      <ConsultationForm />
      <CareersSection />
      <Footer />
    </>
  );
}
