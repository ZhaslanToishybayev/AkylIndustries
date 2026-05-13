"use client";

import { PROGRAMS } from "@/lib/programs";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ProgramsPageClient() {
  return (
    <>
      <PageHero
        label="Defense Programs"
        title="Оборонные программы"
        subtitle="8 государственных программ национального масштаба для МО и силовых структур РК."
        badge="classified"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          <div className="flex flex-col gap-4">
            {PROGRAMS.map((prog, i) => (
              <ScrollReveal key={prog.slug} delay={i * 0.06}>
                <div
                  className="p-7 rounded-lg transition-all duration-300"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230, 199, 122, 0.08)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.25)";
                    e.currentTarget.style.backgroundColor = "#231308";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.08)";
                    e.currentTarget.style.backgroundColor = "#1C0F07";
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                    {/* Left: code + badge */}
                    <div className="flex flex-col gap-3 shrink-0 sm:w-48">
                      <span
                        className="text-[11px] tracking-widest"
                        style={{ color: "rgba(230,199,122,0.4)", fontFamily: "var(--font-unbounded)" }}
                      >
                        {prog.code}
                      </span>
                      <ClassifiedBadge variant={prog.badge} />
                      <div
                        className="text-[11px] tracking-widest uppercase"
                        style={{ color: "#48C7D9", fontFamily: "var(--font-unbounded)" }}
                      >
                        {prog.tag}
                      </div>
                      <div
                        className="text-xs"
                        style={{ color: "rgba(240,232,220,0.3)", fontFamily: "var(--font-commissioner)" }}
                      >
                        {prog.timeline}
                      </div>
                    </div>

                    {/* Center: name + partner + objective */}
                    <div className="flex-1 flex flex-col gap-3">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3
                          className="text-sm font-bold leading-snug"
                          style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                        >
                          {prog.nameRu}
                        </h3>
                        <span
                          className="text-[11px] tracking-widest uppercase px-2 py-0.5 rounded"
                          style={{
                            color: "rgba(240,232,220,0.4)",
                            backgroundColor: "rgba(240,232,220,0.04)",
                            border: "1px solid rgba(240,232,220,0.1)",
                            fontFamily: "var(--font-unbounded)",
                          }}
                        >
                          {prog.partner}
                        </span>
                      </div>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "rgba(240,232,220,0.55)", fontFamily: "var(--font-commissioner)" }}
                      >
                        {prog.objective}
                      </p>
                    </div>

                    {/* Right: scope */}
                    <div className="shrink-0 sm:w-64">
                      <h4
                        className="text-[11px] tracking-widest uppercase mb-3"
                        style={{ color: "rgba(230,199,122,0.4)", fontFamily: "var(--font-unbounded)" }}
                      >
                        Объём программы
                      </h4>
                      <ul className="space-y-2">
                        {prog.scope.map((item, j) => (
                          <li key={j} className="flex items-start gap-2">
                            <div
                              className="w-1 h-1 rounded-full mt-1.5 shrink-0"
                              style={{ backgroundColor: "rgba(230,199,122,0.4)" }}
                            />
                            <span
                              className="text-[11px] leading-relaxed"
                              style={{ color: "rgba(240,232,220,0.45)", fontFamily: "var(--font-commissioner)" }}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
