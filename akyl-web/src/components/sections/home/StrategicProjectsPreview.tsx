"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import { Link } from "@/i18n/navigation";

const PROJECTS = [
  {
    slug: "fpv-drone-ai-program",
    code: "AKI-001",
    name: "FPV Drone AI Platform",
    objective: "Автономная FPV-платформа с AI-наведением и роевой координацией.",
    badge: "restricted" as const,
    program: "МО · UAV",
  },
  {
    slug: "ai-tankette-program",
    code: "AKI-002",
    name: "AI Tankette Platform",
    objective: "Автономная наземная платформа для разведки и поддержки.",
    badge: "classified" as const,
    program: "МО · UGV",
  },
  {
    slug: "swarm-coordination",
    code: "AKI-003",
    name: "Swarm Coordination Systems",
    objective: "Мультиагентная координация роёв UAV/UGV в реальном времени.",
    badge: "classified" as const,
    program: "R&D · SWARM",
  },
  {
    slug: "mine-detection",
    code: "AKI-004",
    name: "Mine Detection Systems",
    objective: "Автономное обнаружение и нейтрализация взрывоопасных объектов.",
    badge: "restricted" as const,
    program: "КазИнж · EOD",
  },
  {
    slug: "mission-planning",
    code: "AKI-005",
    name: "Mission Planning Systems",
    objective: "C2-системы планирования и управления тактическими операциями.",
    badge: "tech" as const,
    program: "МО · C2",
  },
  {
    slug: "tactical-robotics",
    code: "AKI-006",
    name: "Autonomous Tactical Robotics",
    objective: "Платформы тактической робототехники для патрулирования и разведки.",
    badge: "restricted" as const,
    program: "МО · GROUND",
  },
];

export default function StrategicProjectsPreview() {
  return (
    <section
      className="py-24"
      style={{ backgroundColor: "#0E0703" }}
    >
      <div className="container">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <SectionHeader
              label="Strategic Programs"
              title="Ключевые проекты"
              subtitle="Defense-программы национального масштаба для МО и государственных структур."
            />
            <Link
              href="/projects"
              className="text-xs tracking-widest uppercase shrink-0 transition-colors duration-200"
              style={{ color: "rgba(230,199,122,0.6)", fontFamily: "var(--font-unbounded)" }}
            >
              Все проекты →
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((proj, i) => (
            <ScrollReveal key={proj.slug} delay={i * 0.08}>
              <Link href={`/projects/${proj.slug}`}>
                <div
                  className="group p-7 rounded-lg transition-all duration-300 h-full cursor-pointer flex flex-col gap-5"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230, 199, 122, 0.1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.3)";
                    e.currentTarget.style.backgroundColor = "#231308";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.1)";
                    e.currentTarget.style.backgroundColor = "#1C0F07";
                  }}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] tracking-widest"
                      style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                    >
                      {proj.code}
                    </span>
                    <ClassifiedBadge variant={proj.badge} />
                  </div>

                  {/* Title */}
                  <h3
                    className="text-base font-bold leading-snug"
                    style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                  >
                    {proj.name}
                  </h3>

                  {/* Objective */}
                  <p
                    className="text-sm leading-relaxed flex-1"
                    style={{ color: "rgba(240,232,220,0.65)", fontFamily: "var(--font-commissioner)" }}
                  >
                    {proj.objective}
                  </p>

                  {/* Program tag */}
                  <div
                    className="text-[11px] tracking-widest uppercase pt-3 border-t"
                    style={{
                      color: "#48C7D9",
                      borderColor: "rgba(72,199,217,0.15)",
                      fontFamily: "var(--font-unbounded)",
                    }}
                  >
                    {proj.program}
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
