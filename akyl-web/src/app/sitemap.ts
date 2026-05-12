import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://akylindustries.kz";
const LOCALES = ["ru", "kz", "en"] as const;

const ROUTES = [
  { path: "", priority: 1.0 },
  { path: "/capabilities", priority: 0.9 },
  { path: "/systems", priority: 0.9 },
  { path: "/programs", priority: 0.9 },
  { path: "/r-and-d", priority: 0.95 },
  { path: "/projects", priority: 0.85 },
  { path: "/mission-control", priority: 0.8 },
  { path: "/government", priority: 0.8 },
  { path: "/partnerships", priority: 0.75 },
  { path: "/investors", priority: 0.75 },
  { path: "/media", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/careers", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap(({ path, priority }) =>
    LOCALES.map((locale) => ({
      url: `${BASE_URL}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority,
    }))
  );
}
