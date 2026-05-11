import HeroSection from "@/components/sections/home/HeroSection";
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
