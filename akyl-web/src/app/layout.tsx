import type { Metadata } from "next";
import { Unbounded, Commissioner } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const commissioner = Commissioner({
  variable: "--font-commissioner",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Akyl Industries — Autonomous Defense Systems",
    template: "%s | Akyl Industries",
  },
  description:
    "Akyl Industries develops autonomous defense systems, AI-powered battlefield platforms, and strategic technologies for national security.",
  keywords: ["defense technology", "autonomous systems", "AI defense", "unmanned systems"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${unbounded.variable} ${commissioner.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
