import type { Metadata } from "next";
import MissionControlPageClient from "./PageClient";

export const metadata: Metadata = {
  title: "Mission Control Platforms | Akyl Industries",
  description: "Mission Core OS, Swarm Command Console, ISR Data Fusion Center, and Mission Planning Suite — C2 and command systems for autonomous defense operations.",
  openGraph: {
    title: "Mission Control Platforms | Akyl Industries",
    description: "Command, control, intelligence, and mission planning platforms for autonomous forces.",
    type: "website",
  },
};

export default function MissionControlPage() {
  return <MissionControlPageClient />;
}
