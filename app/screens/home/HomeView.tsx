import { useRef } from "react";
import { motion, useInView } from "framer-motion";

import HeroSection from "~/components/home/HomeHeroSection";
import SloganSection from "~/components/home/HomeSloganSection";
import PortfolioSection from "~/components/home/HomePortfolioSection";
import CompanyProfileSection from "~/components/home/HomeCompanySection";
import ClientFlowSection from "~/components/home/HomeClientsSection";
import CompanyWorkSection from "~/components/home/HomeServicesSection";
import ContactSection from "~/components/home/HomeContactSection";

export default function HomeView() {
  const workRef = useRef<HTMLDivElement>(null);

  const isWorkVisible = useInView(workRef, {
    margin: "-20% 0px -20% 0px",
  });

  return (
    <motion.main
      animate={{
        backgroundColor: isWorkVisible ? "#fff" : "#000",
        color: isWorkVisible ? "#000" : "#fff",
      }}
      transition={{
        duration: 0.5,
        ease: "easeInOut",
      }}
      className="space-y-60"
    >
      <HeroSection />

      <SloganSection />

      <PortfolioSection />

      <CompanyProfileSection />

      <div ref={workRef} className="space-y-52">
        <ClientFlowSection />
        <CompanyWorkSection />
        <ContactSection />
      </div>
    </motion.main>
  );
}
