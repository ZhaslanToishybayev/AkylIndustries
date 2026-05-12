import type { Metadata } from "next";
import HeroSection from "@/components/sections/home/HeroSection";

export const metadata: Metadata = {
  title: "Akyl Industries — Autonomous Defense Systems Company",
  description: "Akyl Industries develops autonomous defense systems, AI-powered battlefield platforms, and strategic technologies for government, national security, and defense modernization.",
  openGraph: {
    title: "Akyl Industries — Autonomous Defense Systems Company",
    description: "AI • Swarm Systems • National Security • Autonomous Systems",
    type: "website",
  },
};
import TrustBlock from "@/components/sections/home/TrustBlock";
import CoreSystemsPreview from "@/components/sections/home/CoreSystemsPreview";
import StrategicProjectsPreview from "@/components/sections/home/StrategicProjectsPreview";
import WhyAkyl from "@/components/sections/home/WhyAkyl";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBlock />
      <CoreSystemsPreview />
      <StrategicProjectsPreview />
      <WhyAkyl />
    </>
  );
}
