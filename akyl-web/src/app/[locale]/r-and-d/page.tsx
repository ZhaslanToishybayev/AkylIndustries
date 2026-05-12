import type { Metadata } from "next";
import RndPageClient from "./PageClient";

export const metadata: Metadata = {
  title: "Defense R&D Center | Akyl Industries",
  description: "Proprietary research in AI Combat Systems, Autonomous Navigation, Swarm Engine, Tactical CV Systems, Distributed Intelligence, Defense Decision Systems, Battlefield Simulation, and ISR Fusion.",
  openGraph: {
    title: "Defense R&D Center | Akyl Industries",
    description: "Proprietary Research. Classified Development. National-Scale Deployment.",
    type: "website",
  },
};

export default function RndPage() {
  return <RndPageClient />;
}
