"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("footer");
  const tl = useTranslations("footer.links");
  const ts = useTranslations("footer.sections");

  const columns = [
    {
      title: ts("company"),
      links: [
        { label: tl("about"),   href: "/about" },
        { label: tl("rnd"),     href: "/r-and-d" },
        { label: tl("careers"), href: "/careers" },
        { label: tl("media"),   href: "/media" },
      ],
    },
    {
      title: ts("technology"),
      links: [
        { label: tl("capabilities"),   href: "/capabilities" },
        { label: tl("systems"),        href: "/systems" },
        { label: tl("missionControl"), href: "/mission-control" },
      ],
    },
    {
      title: ts("programs"),
      links: [
        { label: tl("defensePrograms"),  href: "/programs" },
        { label: tl("strategicProjects"), href: "/projects" },
      ],
    },
    {
      title: ts("cooperation"),
      links: [
        { label: tl("government"),   href: "/government" },
        { label: tl("partnerships"), href: "/partnerships" },
        { label: tl("investors"),    href: "/investors" },
        { label: tl("contact"),      href: "/contact" },
      ],
    },
  ];

  return (
    <footer
      className="mt-auto border-t"
      style={{
        backgroundColor: "#080503",
        borderColor: "rgba(230, 199, 122, 0.1)",
      }}
    >
      <div className="container py-16">
        {/* Top: logo + columns */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">

          {/* Logo block */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div
                className="w-8 h-8 flex items-center justify-center rounded"
                style={{ backgroundColor: "#E6C77A" }}
              >
                <span
                  className="text-xs font-bold"
                  style={{ color: "#080503", fontFamily: "var(--font-unbounded)" }}
                >
                  AI
                </span>
              </div>
              <span
                className="text-sm font-bold tracking-widest uppercase"
                style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
              >
                Akyl Industries
              </span>
            </Link>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "rgba(240, 232, 220, 0.45)" }}
            >
              {t("tagline")}
            </p>
            {/* Accent line */}
            <div
              className="w-8 h-px"
              style={{ backgroundColor: "#E6C77A" }}
            />
          </div>

          {/* Nav columns */}
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <span
                className="text-[10px] tracking-widest uppercase font-semibold"
                style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
              >
                {col.title}
              </span>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs tracking-wide transition-colors duration-200"
                      style={{ color: "rgba(240, 232, 220, 0.5)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#F0E8DC")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 232, 220, 0.5)")}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom: copyright + classification note */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t"
          style={{ borderColor: "rgba(230, 199, 122, 0.08)" }}
        >
          <p
            className="text-[11px] tracking-wide"
            style={{ color: "rgba(240, 232, 220, 0.3)" }}
          >
            {t("copyright")}
          </p>
          <p
            className="text-[10px] tracking-widest uppercase"
            style={{ color: "rgba(72, 199, 217, 0.4)" }}
          >
            Defense-Grade Infrastructure
          </p>
        </div>
      </div>
    </footer>
  );
}
