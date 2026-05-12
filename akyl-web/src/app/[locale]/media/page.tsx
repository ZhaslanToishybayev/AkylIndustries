import type { Metadata } from "next";
import MediaPageClient from "./PageClient";

export const metadata: Metadata = {
  title: "Media & Intelligence | Akyl Industries",
  description: "Official news, press releases, R&D publications, and defense conference coverage from Akyl Industries.",
  openGraph: {
    title: "Media & Intelligence | Akyl Industries",
    description: "Official news and strategic communications from Akyl Industries.",
    type: "website",
  },
};

export default function MediaPage() {
  return <MediaPageClient />;
}
