"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const ADVANTAGES = [
  {
    code: "01",
    title: "Proprietary AI Stack",
    desc: "Собственные алгоритмы AI-наведения, роевой координации и автономного принятия решений — без зарубежных зависимостей.",
  },
  {
    code: "02",
    title: "Defense-Grade Engineering",
    desc: "Соответствие стандартам МО РК. Испытания в реальных полевых условиях. Сертификация по военным регламентам.",
  },
  {
    code: "03",
    title: "Rapid Deployment",
    desc: "От прототипа до боевого применения за 90 дней. Agile defense development с непрерывной интеграцией.",
  },
  {
    code: "04",
    title: "National Security Focus",
    desc: "Технологии разработаны исключительно для национальных интересов Казахстана. Суверенный контроль над критическими системами.",
  },
  {
    code: "05",
    title: "Swarm Intelligence",
    desc: "Уникальные алгоритмы мультиагентной координации для UAV/UGV роёв до 512 единиц в реальном времени.",
  },
  {
    code: "06",
    title: "Full-Spectrum Support",
    desc: "Жизненный цикл от R&D до боевого применения: разработка, производство, логистика, обучение, техподдержка.",
  },
];

const STATS = [
  { value: 8, suffix: "+", label: "Defense Programs" },
  { value: 12, suffix: "", label: "R&D Directions" },
  { value: 6, suffix: "", label: "Strategic Projects" },
  { value: 3, suffix: "", label: "State Partners" },
];

export default function WhyAkyl() {
  return (
    <section
      className="py-24"
      style={{ backgroundColor: "#120A04" }}
    >
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="Competitive Edge"
            title="Почему Akyl Industries"
            subtitle="Единственная казахстанская компания с полным циклом разработки автономных оборонных платформ."
          />
        </ScrollReveal>

        {/* Stats row */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px mt-14 mb-16 rounded-lg overflow-hidden"
          style={{ backgroundColor: "rgba(230,199,122,0.08)" }}
        >
          {STATS.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div
                className="flex flex-col items-center justify-center py-8 px-6 text-center"
                style={{ backgroundColor: "#120A04" }}
              >
                <div
                  className="text-4xl font-bold mb-1"
                  style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div
                  className="text-[11px] tracking-widest uppercase"
                  style={{ color: "rgba(240,232,220,0.4)", fontFamily: "var(--font-unbounded)" }}
                >
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Advantages grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((adv, i) => (
            <ScrollReveal key={adv.code} delay={i * 0.07}>
              <div
                className="p-8 rounded-lg h-full transition-all duration-300"
                style={{
                  backgroundColor: "#1C0F07",
                  border: "1px solid rgba(230, 199, 122, 0.08)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.08)";
                }}
              >
                <div
                  className="text-[11px] tracking-widest mb-4"
                  style={{ color: "rgba(230,199,122,0.35)", fontFamily: "var(--font-unbounded)" }}
                >
                  {adv.code}
                </div>
                <h3
                  className="text-base font-bold mb-3 leading-snug"
                  style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                >
                  {adv.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(240,232,220,0.65)", fontFamily: "var(--font-commissioner)" }}
                >
                  {adv.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
