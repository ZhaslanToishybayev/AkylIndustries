"use client";

import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import { Link } from "@/i18n/navigation";

const PLATFORMS = [
  {
    code: "MCP-01",
    name: "Mission Core OS",
    nameRu: "Операционная система миссий",
    desc: "Защищённая ОС для тактического командования и управления смешанными силами UAV/UGV.",
    features: ["Реальное время", "AES-256 + PQC", "NATO APP-6D", "До 1024 узлов"],
    badge: "tech" as const,
    tag: "C2",
    href: "/systems/mission-core-os",
  },
  {
    code: "MCP-02",
    name: "Swarm Command Console",
    nameRu: "Консоль управления роем",
    desc: "Интерфейс оператора для управления роями до 128 UAV/UGV агентов с минимальной когнитивной нагрузкой.",
    features: ["1 оператор → 128 агентов", "3D тактическая карта", "Voice control", "AR поддержка"],
    badge: "restricted" as const,
    tag: "SWARM HMI",
    href: "/systems/swarm-coord",
  },
  {
    code: "MCP-03",
    name: "ISR Data Fusion Center",
    nameRu: "Центр слияния разведданных",
    desc: "Автоматическая агрегация разведывательных данных от UAV, сенсоров и внешних источников в единую картину.",
    features: ["Multi-source fusion", "AI-классификация угроз", "Автоотчёты", "Защищённый архив"],
    badge: "classified" as const,
    tag: "ISR",
    href: "/capabilities/isr-platforms",
  },
  {
    code: "MCP-04",
    name: "Mission Planning Suite",
    nameRu: "Комплекс планирования миссий",
    desc: "Инструменты автоматического планирования маршрутов, ресурсов и временных рамок тактических операций.",
    features: ["Автопланировщик маршрутов", "Анализ угроз", "Сценарии what-if", "Экспорт в C2"],
    badge: "tech" as const,
    tag: "PLANNING",
    href: "/projects/mission-planning",
  },
];

export default function MissionControlPageClient() {
  return (
    <>
      <PageHero
        label="Mission Control Platforms"
        title="Системы управления миссиями"
        subtitle="Комплекс платформ командования, управления, разведки и планирования тактических операций."
        badge="classified"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          {/* Architecture diagram (text-based) */}
          <ScrollReveal>
            <div
              className="p-8 rounded-lg mb-12 text-center"
              style={{
                backgroundColor: "#1C0F07",
                border: "1px solid rgba(230,199,122,0.1)",
              }}
            >
              <div
                className="text-xs tracking-widest uppercase mb-6"
                style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
              >
                Архитектура платформы
              </div>
              <div className="flex flex-wrap justify-center items-center gap-3 text-xs">
                {["UAV Fleet", "UGV Fleet", "ISR Sensors"].map((src) => (
                  <span
                    key={src}
                    className="px-3 py-1.5 rounded"
                    style={{
                      color: "#48C7D9",
                      backgroundColor: "rgba(72,199,217,0.08)",
                      border: "1px solid rgba(72,199,217,0.2)",
                      fontFamily: "var(--font-unbounded)",
                    }}
                  >
                    {src}
                  </span>
                ))}
                <span style={{ color: "rgba(230,199,122,0.4)" }}>→</span>
                <span
                  className="px-4 py-2 rounded font-bold"
                  style={{
                    color: "#E6C77A",
                    backgroundColor: "rgba(230,199,122,0.1)",
                    border: "1px solid rgba(230,199,122,0.3)",
                    fontFamily: "var(--font-unbounded)",
                  }}
                >
                  Mission Core OS
                </span>
                <span style={{ color: "rgba(230,199,122,0.4)" }}>→</span>
                {["Commander", "Swarm Console", "ISR Center"].map((dst) => (
                  <span
                    key={dst}
                    className="px-3 py-1.5 rounded"
                    style={{
                      color: "rgba(240,232,220,0.6)",
                      backgroundColor: "rgba(240,232,220,0.04)",
                      border: "1px solid rgba(240,232,220,0.1)",
                      fontFamily: "var(--font-unbounded)",
                    }}
                  >
                    {dst}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Platforms */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PLATFORMS.map((plat, i) => (
              <ScrollReveal key={plat.code} delay={i * 0.08}>
                <Link href={plat.href}>
                  <div
                    className="p-7 rounded-lg h-full transition-all duration-300 flex flex-col gap-4 cursor-pointer"
                    style={{
                      backgroundColor: "#1C0F07",
                      border: "1px solid rgba(230,199,122,0.1)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(230,199,122,0.3)";
                      e.currentTarget.style.backgroundColor = "#231308";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(230,199,122,0.1)";
                      e.currentTarget.style.backgroundColor = "#1C0F07";
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[11px] tracking-widest"
                        style={{ color: "rgba(230,199,122,0.4)", fontFamily: "var(--font-unbounded)" }}
                      >
                        {plat.code}
                      </span>
                      <ClassifiedBadge variant={plat.badge} />
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className="text-[11px] tracking-widest uppercase px-2 py-0.5 rounded"
                        style={{
                          color: "#48C7D9",
                          backgroundColor: "rgba(72,199,217,0.08)",
                          border: "1px solid rgba(72,199,217,0.2)",
                          fontFamily: "var(--font-unbounded)",
                        }}
                      >
                        {plat.tag}
                      </span>
                    </div>

                    <h3
                      className="text-base font-bold leading-snug"
                      style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                    >
                      {plat.nameRu}
                    </h3>

                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "rgba(240,232,220,0.55)", fontFamily: "var(--font-commissioner)" }}
                    >
                      {plat.desc}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-3 border-t" style={{ borderColor: "rgba(230,199,122,0.08)" }}>
                      {plat.features.map((feat) => (
                        <span
                          key={feat}
                          className="text-[11px] tracking-wide px-2 py-0.5 rounded"
                          style={{
                            color: "rgba(240,232,220,0.45)",
                            backgroundColor: "rgba(240,232,220,0.04)",
                            border: "1px solid rgba(240,232,220,0.08)",
                            fontFamily: "var(--font-commissioner)",
                          }}
                        >
                          {feat}
                        </span>
                      ))}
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
