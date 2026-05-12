import type { Metadata } from "next";
import ProjectsPageClient from "./PageClient";

export const metadata: Metadata = {
  title: "Strategic Projects | Akyl Industries",
  description: "Defense programs for the Ministry of Defence, KazInzh, AI Tankette Systems, FPV AI Programs, Mine Detection, Tactical Robotics, and Mission Core Systems.",
  openGraph: {
    title: "Strategic Projects | Akyl Industries",
    description: "Defense case platform — strategic programs and mission-critical deployments.",
    type: "website",
  },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
