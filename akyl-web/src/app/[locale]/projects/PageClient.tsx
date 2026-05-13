"use client";

import { PROJECTS } from "@/lib/projects";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Link } from "@/i18n/navigation";

const STATUS_CONFIG = {
  active: { label: "Активен", color: "#4CAF82" },
  completed: { label: "Завершён", color: "#E6C77A" },
  planning: { label: "Планирование", color: "#48C7D9" },
};

export default function ProjectsPageClient() {
  return (
    <>
      <PageHero
        label="Strategic Projects"
        title="Стратегические проекты"
        subtitle="Defense-программы национального масштаба для МО и государственных структур РК."
        badge="restricted"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((proj, i) => (
              <ScrollReveal key={proj.slug} delay={i * 0.07}>
                <Link href={`/projects/${proj.slug}`}>
                  <div
                    className="p-8 rounded-lg h-full transition-all duration-300 flex flex-col gap-5 cursor-pointer"
                    style={{
                      backgroundColor: "#1C0F07",
                      border: "1px solid rgba(230, 199, 122, 0.1)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.35)";
                      e.currentTarget.style.backgroundColor = "#231308";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.1)";
                      e.currentTarget.style.backgroundColor = "#1C0F07";
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[11px] tracking-widest"
                        style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                      >
                        {proj.code}
                      </span>
                      <ClassifiedBadge variant={proj.badge} />
                    </div>

                    <h3
                      className="text-base font-bold leading-snug"
                      style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                    >
                      {proj.nameRu}
                    </h3>

                    <p
                      className="text-sm leading-relaxed flex-1"
                      style={{ color: "rgba(240,232,220,0.65)", fontFamily: "var(--font-commissioner)" }}
                    >
                      {proj.objective}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: "rgba(72,199,217,0.15)" }}>
                      <span
                        className="text-[11px] tracking-widest uppercase"
                        style={{ color: "#48C7D9", fontFamily: "var(--font-unbounded)" }}
                      >
                        {proj.program}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: STATUS_CONFIG[proj.status].color }}
                        />
                        <span
                          className="text-[11px] tracking-widest"
                          style={{ color: STATUS_CONFIG[proj.status].color, fontFamily: "var(--font-unbounded)" }}
                        >
                          {STATUS_CONFIG[proj.status].label}
                        </span>
                      </div>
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
