"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

const NAV_LINKS = [
  { key: "capabilities",   href: "/capabilities" },
  { key: "systems",        href: "/systems" },
  { key: "rnd",            href: "/r-and-d" },
  { key: "projects",       href: "/projects" },
  { key: "missionControl", href: "/mission-control" },
  { key: "contact",        href: "/contact" },
] as const;

const SECONDARY_NAV_LINKS = [
  { key: "about",  href: "/about" },
  { key: "media",  href: "/media" },
] as const;

const LOCALES = [
  { code: "ru", label: "RU" },
  { code: "kz", label: "KZ" },
  { code: "en", label: "EN" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchLocale = (next: string) => {
    router.replace(pathname, { locale: next });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(18, 10, 4, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(230, 199, 122, 0.12)" : "1px solid transparent",
      }}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div
              className="w-8 h-8 flex items-center justify-center rounded"
              style={{ backgroundColor: "#E6C77A" }}
            >
              <span
                className="text-xs font-bold tracking-wider"
                style={{ color: "#080503", fontFamily: "var(--font-unbounded)" }}
              >
                AI
              </span>
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-sm font-bold tracking-widest uppercase"
                style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
              >
                Akyl Industries
              </span>
              <span
                className="text-[10px] tracking-widest uppercase"
                style={{ color: "rgba(230,199,122,0.7)" }}
              >
                DefenseTech
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                className="text-xs tracking-widest uppercase transition-colors duration-200"
                style={{
                  color: "rgba(240, 232, 220, 0.65)",
                  fontFamily: "var(--font-commissioner)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#E6C77A")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 232, 220, 0.65)")}
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          {/* Right: locale switcher + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Locale switcher */}
            <div className="flex items-center gap-1">
              {LOCALES.map(({ code, label }) => (
                <button
                  key={code}
                  onClick={() => switchLocale(code)}
                  className="px-2 py-1 text-[10px] tracking-widest uppercase transition-all duration-200 rounded"
                  style={{
                    color: locale === code ? "#E6C77A" : "rgba(240, 232, 220, 0.4)",
                    backgroundColor: locale === code ? "rgba(230, 199, 122, 0.1)" : "transparent",
                    fontFamily: "var(--font-unbounded)",
                    border: locale === code ? "1px solid rgba(230, 199, 122, 0.3)" : "1px solid transparent",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* CTA button */}
            <Link
              href="/contact"
              className="px-4 py-2 text-xs tracking-widest uppercase font-medium transition-all duration-200"
              style={{
                backgroundColor: "#E6C77A",
                color: "#080503",
                fontFamily: "var(--font-unbounded)",
                borderRadius: "4px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#FFD700")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#E6C77A")}
            >
              {t("cta")}
            </Link>
          </div>

          {/* Mobile burger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-5 h-px transition-all duration-300"
                style={{ backgroundColor: "#E6C77A" }}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="lg:hidden border-t"
          style={{
            backgroundColor: "rgba(18, 10, 4, 0.97)",
            borderColor: "rgba(230, 199, 122, 0.12)",
          }}
        >
          <div className="container py-6 flex flex-col gap-4">
            {NAV_LINKS.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-widest uppercase py-2"
                style={{ color: "#F0E8DC", fontFamily: "var(--font-commissioner)" }}
              >
                {t(key)}
              </Link>
            ))}
            {SECONDARY_NAV_LINKS.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-widest uppercase py-2"
                style={{ color: "rgba(240,232,220,0.5)", fontFamily: "var(--font-commissioner)" }}
              >
                {t(key)}
              </Link>
            ))}
            <div className="flex items-center gap-2 pt-2 border-t" style={{ borderColor: "rgba(230, 199, 122, 0.12)" }}>
              {LOCALES.map(({ code, label }) => (
                <button
                  key={code}
                  onClick={() => { switchLocale(code); setMenuOpen(false); }}
                  className="px-3 py-1.5 text-xs tracking-widest uppercase rounded"
                  style={{
                    color: locale === code ? "#E6C77A" : "rgba(240, 232, 220, 0.4)",
                    backgroundColor: locale === code ? "rgba(230, 199, 122, 0.1)" : "transparent",
                    fontFamily: "var(--font-unbounded)",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
