"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import { Link } from "@/i18n/navigation";

const SYSTEMS = [
  { slug: "fpv-drone-ai",    name: "FPV Drone AI Platform",     tag: "UAV",     badge: "tech"       },
  { slug: "ai-tankette",     name: "AI Tankette UGV",           tag: "UGV",     badge: "restricted" },
  { slug: "swarm-coord",     name: "Swarm Coordination",        tag: "SWARM",   badge: "classified" },
  { slug: "counter-uav",     name: "Counter-UAV Network",       tag: "C-UAV",   badge: "tech"       },
  { slug: "mine-detection",  name: "Autonomous Mine Detection", tag: "EOD",     badge: "restricted" },
  { slug: "mission-core-os", name: "Mission Core OS",           tag: "C2",      badge: "tech"       },
  { slug: "tactical-robotics", name: "Tactical Robotics",       tag: "GROUND",  badge: "tech"       },
  { slug: "defense-sim",     name: "Defense Digital Twin",      tag: "SIM",     badge: "tech"       },
] as const;

export default function CoreSystemsPreview() {
  return (
    <section
      className="py-24"
      style={{ backgroundColor: "#120A04" }}
    >
      <div className="container">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <SectionHeader
              label="Autonomous Platforms"
              title="Core Systems"
              subtitle="Автономные платформы национального оборонного уровня."
            />
            <Link
              href="/systems"
              className="text-[10px] tracking-widest uppercase shrink-0 transition-colors duration-200"
              style={{ color: "rgba(230,199,122,0.6)", fontFamily: "var(--font-unbounded)" }}
            >
              Все системы →
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SYSTEMS.map((sys, i) => (
            <ScrollReveal key={sys.slug} delay={i * 0.06}>
              <Link href={`/systems/${sys.slug}`}>
                <div
                  className="group p-5 rounded-lg transition-all duration-300 h-full cursor-pointer"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230, 199, 122, 0.08)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.35)";
                    e.currentTarget.style.boxShadow = "0 0 20px rgba(230,199,122,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.08)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className="text-[9px] tracking-widest uppercase px-2 py-0.5 rounded"
                      style={{
                        color: "#48C7D9",
                        backgroundColor: "rgba(72,199,217,0.08)",
                        border: "1px solid rgba(72,199,217,0.2)",
                        fontFamily: "var(--font-unbounded)",
                      }}
                    >
                      {sys.tag}
                    </span>
                    <ClassifiedBadge variant={sys.badge as "tech" | "restricted" | "classified"} />
                  </div>
                  <h3
                    className="text-base font-semibold leading-snug"
                    style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                  >
                    {sys.name}
                  </h3>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
