import type { Metadata } from "next";
import CapabilitiesPageClient from "./PageClient";

export const metadata: Metadata = {
  title: "Core Capabilities | Akyl Industries",
  description: "AI Drone Systems, Autonomous Ground Vehicles, Swarm Intelligence, Counter-UAV, Battlefield AI, Tactical Robotics, Mission Control OS, and Defense Simulation capabilities.",
  openGraph: {
    title: "Core Capabilities | Akyl Industries",
    description: "Autonomous aerial systems, UGV platforms, swarm intelligence, counter-UAV, and AI battlefield systems.",
    type: "website",
  },
};

export default function CapabilitiesPage() {
  return <CapabilitiesPageClient />;
}
