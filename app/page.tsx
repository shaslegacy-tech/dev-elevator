import Header from "@/components/layout/Header";

import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import ProductsSection from "@/components/home/ProductsSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import MaintenanceSection from "@/components/home/MaintenanceSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactSection from "@/components/home/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
        <Hero />
        <AboutSection />
        <ProductsSection />
        <WhyChooseSection />
        <ProjectsSection />
        <MaintenanceSection />
        <TestimonialsSection />
        <ContactSection />
    </>
  );
}