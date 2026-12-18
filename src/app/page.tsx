import React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/landing/hero";
import { MissionSection } from "@/components/landing/mission";
import { WorkflowSection } from "@/components/landing/workflow";
import { FeaturesSection } from "@/components/landing/features";
import { ImpactDemoSection } from "@/components/landing/impact-demo";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Landing Content */}
      <main className="flex-grow">
        <HeroSection />
        <MissionSection />
        <WorkflowSection />
        <FeaturesSection />
        <ImpactDemoSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
