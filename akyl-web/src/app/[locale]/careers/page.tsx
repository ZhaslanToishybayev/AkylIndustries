import type { Metadata } from "next";
import CareersPageClient from "./PageClient";

export const metadata: Metadata = {
  title: "Careers | Akyl Industries",
  description: "Join Akyl Industries — Kazakhstan's DefenseTech leader. Open positions in AI/ML engineering, autonomous systems, robotics, and defense software development.",
  openGraph: {
    title: "Careers | Akyl Industries",
    description: "Build the future of autonomous defense. Join our engineering team.",
    type: "website",
  },
};

export default function CareersPage() {
  return <CareersPageClient />;
}
