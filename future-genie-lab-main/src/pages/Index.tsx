import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import DemoSection from "@/components/DemoSection";
import CoursesSection from "@/components/CoursesSection";
import ScheduleSection from "@/components/ScheduleSection";
import PricingSection from "@/components/PricingSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Scene3DBackground from "@/components/Scene3DBackground";
import AIChatbot from "@/components/AIChatbot";

const Index = () => (
  <>
    <Suspense fallback={null}>
      <Scene3DBackground />
    </Suspense>
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <DemoSection />
    <CoursesSection />
    <ScheduleSection />
    <PricingSection />
    <ContactSection />
    <Footer />
    <AIChatbot />
  </>
);

export default Index;
