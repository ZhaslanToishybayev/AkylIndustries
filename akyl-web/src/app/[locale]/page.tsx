import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("hero");

  return (
    <section
      className="relative min-h-screen flex items-center defense-grid"
      style={{ backgroundColor: "#120A04" }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(230,199,122,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 pt-32 pb-24">
        <div className="max-w-4xl">

          {/* Label */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-6 h-px" style={{ backgroundColor: "#E6C77A" }} />
            <span
              className="text-[10px] tracking-[0.3em] uppercase"
              style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
            >
              Akyl Industries
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            style={{
              color: "#F0E8DC",
              fontFamily: "var(--font-unbounded)",
              lineHeight: 1.05,
            }}
          >
            {t("title")}
          </h1>

          {/* Subtitle */}
          <p
            className="text-sm sm:text-base tracking-widest uppercase mb-12"
            style={{
              color: "rgba(240, 232, 220, 0.5)",
              fontFamily: "var(--font-commissioner)",
              letterSpacing: "0.2em",
            }}
          >
            {t("subtitle")}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="/partnerships"
              className="inline-flex items-center justify-center px-6 py-3 text-xs tracking-widest uppercase font-semibold transition-all duration-200"
              style={{
                backgroundColor: "#E6C77A",
                color: "#080503",
                fontFamily: "var(--font-unbounded)",
                borderRadius: "4px",
              }}
            >
              {t("cta_partnership")}
            </a>
            <a
              href="/programs"
              className="inline-flex items-center justify-center px-6 py-3 text-xs tracking-widest uppercase font-medium transition-all duration-200"
              style={{
                backgroundColor: "transparent",
                color: "#F0E8DC",
                fontFamily: "var(--font-unbounded)",
                border: "1px solid rgba(230, 199, 122, 0.3)",
                borderRadius: "4px",
              }}
            >
              {t("cta_program")}
            </a>
            <a
              href="/government"
              className="inline-flex items-center justify-center px-6 py-3 text-xs tracking-widest uppercase font-medium transition-all duration-200"
              style={{
                backgroundColor: "transparent",
                color: "rgba(240, 232, 220, 0.6)",
                fontFamily: "var(--font-unbounded)",
                border: "1px solid rgba(230, 199, 122, 0.12)",
                borderRadius: "4px",
              }}
            >
              {t("cta_gov")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
