"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/components/LanguageContext";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StackShowcase from "@/components/StackShowcase";
import ProjectsSection from "@/components/ProjectsSection";
import BotsSection from "@/components/BotsSection";
import PackagesSection from "@/components/PackagesSection";
import ContactFooter from "@/components/ContactFooter";

export default function HomePage() {
  const [selectedScope, setSelectedScope] = useState("");

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <SmoothScroll>
          <div className="min-h-screen bg-[#07110D] text-[#EAE3D2] overflow-x-clip">
            <Header />
            <main>
              <Hero />
              <StackShowcase />
              <ProjectsSection />
              <BotsSection />
              <PackagesSection onSelectScope={setSelectedScope} />
            </main>
            <ContactFooter preselectedScope={selectedScope} />
          </div>
        </SmoothScroll>
      </LanguageProvider>
    </MotionConfig>
  );
}
