"use client";

import { RND_DIRECTIONS } from "@/lib/rnd";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Link } from "@/i18n/navigation";

function TrlBar({ trl }: { trl: number }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="text-[11px] tracking-widest"
        style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
      >
        TRL
      </span>
      <div className="flex gap-0.5">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="w-3 h-1.5 rounded-sm"
            style={{
              backgroundColor: i < trl ? "#E6C77A" : "rgba(230,199,122,0.12)",
            }}
          />
        ))}
      </div>
      <span
        className="text-[11px]"
        style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
      >
        {trl}/9
      </span>
    </div>
  );
}

export default function RndPageClient() {
  return (
    <>
      <PageHero
        label="Defense R&D Center"
        title="Центр оборонных исследований"
        subtitle="9 направлений прикладных и фундаментальных исследований в области автономных оборонных систем."
        badge="classified"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          {/* Summary stats */}
          <ScrollReveal>
            <div
              className="grid grid-cols-3 gap-px mb-16 rounded-lg overflow-hidden"
              style={{ backgroundColor: "rgba(230,199,122,0.06)" }}
            >
              {[
                { value: "67+", label: "Публикаций" },
                { value: "27", label: "Патентов" },
                { value: "9", label: "Направлений R&D" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="py-8 text-center"
                  style={{ backgroundColor: "#0E0703" }}
                >
                  <div
                    className="text-3xl font-bold mb-1"
                    style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-[11px] tracking-widest uppercase"
                    style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Directions grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RND_DIRECTIONS.map((dir, i) => (
              <ScrollReveal key={dir.slug} delay={i * 0.06}>
                <Link href={`/r-and-d/${dir.slug}`}>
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
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[11px] tracking-widest"
                        style={{ color: "rgba(230,199,122,0.4)", fontFamily: "var(--font-unbounded)" }}
                      >
                        {dir.code}
                      </span>
                      <ClassifiedBadge variant={dir.badge} />
                    </div>

                    {/* Tag */}
                    <span
                      className="text-[11px] tracking-widest uppercase px-2 py-0.5 rounded self-start"
                      style={{
                        color: "#48C7D9",
                        backgroundColor: "rgba(72,199,217,0.08)",
                        border: "1px solid rgba(72,199,217,0.2)",
                        fontFamily: "var(--font-unbounded)",
                      }}
                    >
                      {dir.tag}
                    </span>

                    {/* Name */}
                    <h3
                      className="text-base font-bold leading-snug"
                      style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                    >
                      {dir.nameRu}
                    </h3>

                    {/* Tagline */}
                    <p
                      className="text-sm leading-relaxed flex-1"
                      style={{ color: "rgba(240,232,220,0.65)", fontFamily: "var(--font-commissioner)" }}
                    >
                      {dir.tagline}
                    </p>

                    {/* TRL bar */}
                    <div className="pt-3 border-t" style={{ borderColor: "rgba(230,199,122,0.08)" }}>
                      <TrlBar trl={dir.trl} />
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
