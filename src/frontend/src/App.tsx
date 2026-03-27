import { Toaster } from "@/components/ui/sonner";
import { useRef, useState } from "react";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import IndustriesSection from "./components/IndustriesSection";
import Navbar from "./components/Navbar";
import ProcessSection from "./components/ProcessSection";
import RecentProjects from "./components/RecentProjects";
import ServicesSection from "./components/ServicesSection";
import StatsBar from "./components/StatsBar";
import TestimonialsSection from "./components/TestimonialsSection";
import WhyChooseUs from "./components/WhyChooseUs";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const industriesRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: "Home", ref: heroRef },
    { label: "About", ref: aboutRef },
    { label: "Services", ref: servicesRef },
    { label: "Industries", ref: industriesRef },
    { label: "Portfolio", ref: projectsRef },
    { label: "Contact", ref: contactRef },
  ];

  return (
    <div className="min-h-screen bg-background font-body">
      <Toaster position="top-right" />
      <Navbar
        navLinks={navLinks}
        onScrollTo={scrollTo}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onGetQuote={() => scrollTo(contactRef)}
      />
      <main>
        <HeroSection
          ref={heroRef}
          onGetQuote={() => scrollTo(contactRef)}
          onViewWork={() => scrollTo(projectsRef)}
        />
        <StatsBar />
        <ServicesSection ref={servicesRef} />
        <AboutSection ref={aboutRef} />
        <WhyChooseUs />
        <IndustriesSection ref={industriesRef} />
        <ProcessSection ref={processRef} />
        <RecentProjects ref={projectsRef} />
        <TestimonialsSection ref={testimonialsRef} />
        <ContactSection ref={contactRef} />
      </main>
      <Footer
        onScrollTo={scrollTo}
        servicesRef={servicesRef}
        industriesRef={industriesRef}
        projectsRef={projectsRef}
        contactRef={contactRef}
      />
    </div>
  );
}
