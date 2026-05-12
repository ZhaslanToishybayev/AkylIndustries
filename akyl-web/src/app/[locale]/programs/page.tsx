import type { Metadata } from "next";
import ProgramsPageClient from "./PageClient";

export const metadata: Metadata = {
  title: "Defense Programs | Akyl Industries",
  description: "National Defense, Border Security, Critical Infrastructure Protection, Tactical Robotics, Autonomous Surveillance, and Battlefield Intelligence programs.",
  openGraph: {
    title: "Defense Programs | Akyl Industries",
    description: "National security and defense programs for Kazakhstan and strategic partners.",
    type: "website",
  },
};

export default function ProgramsPage() {
  return <ProgramsPageClient />;
}
