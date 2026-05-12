import type { Metadata } from "next";
import SystemsPageClient from "./PageClient";

export const metadata: Metadata = {
  title: "Autonomous Systems | Akyl Industries",
  description: "FPV Drone AI Platform, AI Tankette, Swarm Coordination, Counter-UAV Network, Mine Detection, Mission Core OS, Tactical Robotics, and Defense Digital Twin platforms.",
  openGraph: {
    title: "Autonomous Systems | Akyl Industries",
    description: "AI-powered autonomous platforms for modern defense operations.",
    type: "website",
  },
};

export default function SystemsPage() {
  return <SystemsPageClient />;
}
