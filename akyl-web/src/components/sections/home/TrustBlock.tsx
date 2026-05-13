"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";

const TRUST_ITEMS = [
  {
    icon: "⬡",
    title: "Defense R&D",
    desc: "Proprietary autonomous systems research. AI combat platforms developed in-house.",
  },
  {
    icon: "◈",
    title: "Государственное взаимодействие",
    desc: "Проекты с Министерством обороны и государственными оборонными структурами.",
  },
  {
    icon: "◉",
    title: "Autonomous Platforms",
    desc: "FPV AI, AI Tankette, Swarm Coordination, Counter-UAV — полные платформы.",
  },
  {
    icon: "⬟",
    title: "Strategic Programs",
    desc: "Национальная безопасность, пограничный контроль, защита критической инфраструктуры.",
  },
  {
    icon: "◈",
    title: "Industrial Partners",
    desc: "Defense manufacturing partners и военно-промышленный комплекс.",
  },
  {
    icon: "⬡",
    title: "Export Potential",
    desc: "Defense-tech платформы с международным экспортным позиционированием.",
  },
];

export default function TrustBlock() {
  return (
    <section
      className="py-24"
      style={{ backgroundColor: "#0E0703" }}
    >
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="Strategic Competence"
            title="Почему нам доверяют"
            subtitle="Akyl Industries — стратегический технологический партнёр государства в сфере обороны и автономных систем."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {TRUST_ITEMS.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.08}>
              <div
                className="group p-8 rounded-lg transition-all duration-300 h-full"
                style={{
                  backgroundColor: "#1C0F07",
                  border: "1px solid rgba(230, 199, 122, 0.1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.28)";
                  e.currentTarget.style.backgroundColor = "#231308";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.1)";
                  e.currentTarget.style.backgroundColor = "#1C0F07";
                }}
              >
                <div
                  className="text-xl mb-4"
                  style={{ color: "#E6C77A" }}
                >
                  {item.icon}
                </div>
                <h3
                  className="text-base font-semibold mb-2 tracking-wide"
                  style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(240, 232, 220, 0.65)", fontFamily: "var(--font-commissioner)" }}
                >
                  {item.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
