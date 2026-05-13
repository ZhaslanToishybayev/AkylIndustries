"use client";

import { SYSTEMS } from "@/lib/systems";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Link } from "@/i18n/navigation";

const STATUS_LABEL: Record<string, string> = {
  active: "Активна",
  testing: "Испытания",
  development: "Разработка",
};

const STATUS_COLOR: Record<string, string> = {
  active: "#4CAF82",
  testing: "#E6C77A",
  development: "#48C7D9",
};

export default function SystemsPageClient() {
  return (
    <>
      <PageHero
        label="Autonomous Platforms"
        title="Автономные системы"
        subtitle="8 платформ национального оборонного уровня — UAV, UGV, C2 и симуляция."
        badge="restricted"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SYSTEMS.map((sys, i) => (
              <ScrollReveal key={sys.slug} delay={i * 0.06}>
                <Link href={`/systems/${sys.slug}`}>
                  <div
                    className="p-8 rounded-lg h-full transition-all duration-300 flex flex-col gap-5 cursor-pointer"
                    style={{
                      backgroundColor: "#1C0F07",
                      border: "1px solid rgba(230, 199, 122, 0.08)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.3)";
                      e.currentTarget.style.backgroundColor = "#231308";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.08)";
                      e.currentTarget.style.backgroundColor = "#1C0F07";
                    }}
                  >
                    {/* Top row */}
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[11px] tracking-widest uppercase px-2 py-0.5 rounded"
                        style={{
                          color: "#48C7D9",
                          backgroundColor: "rgba(72,199,217,0.08)",
                          border: "1px solid rgba(72,199,217,0.2)",
                          fontFamily: "var(--font-unbounded)",
                        }}
                      >
                        {sys.tag}
                      </span>
                      <ClassifiedBadge variant={sys.badge} />
                    </div>

                    {/* Code */}
                    <span
                      className="text-[11px] tracking-widest"
                      style={{ color: "rgba(230,199,122,0.35)", fontFamily: "var(--font-unbounded)" }}
                    >
                      {sys.code}
                    </span>

                    {/* Name */}
                    <h3
                      className="text-base font-bold leading-snug"
                      style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                    >
                      {sys.nameRu}
                    </h3>

                    {/* Tagline */}
                    <p
                      className="text-sm leading-relaxed flex-1"
                      style={{ color: "rgba(240,232,220,0.65)", fontFamily: "var(--font-commissioner)" }}
                    >
                      {sys.tagline}
                    </p>

                    {/* Status */}
                    <div className="flex items-center gap-2 pt-3 border-t" style={{ borderColor: "rgba(230,199,122,0.08)" }}>
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: STATUS_COLOR[sys.status] }}
                      />
                      <span
                        className="text-[11px] tracking-widest uppercase"
                        style={{ color: STATUS_COLOR[sys.status], fontFamily: "var(--font-unbounded)" }}
                      >
                        {STATUS_LABEL[sys.status]}
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
