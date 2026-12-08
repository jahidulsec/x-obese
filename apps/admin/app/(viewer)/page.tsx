import FeaturesSection from "@/features/home/components/features-section";
import HeroSection from "@/features/home/components/hero-section";
import HowItWorksSection from "@/features/home/components/how-it-works-section";
import MarathonSection from "@/features/home/components/marathon-section";
import React from "react";

export default function HomePage() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <MarathonSection />
    </main>
  );
}
