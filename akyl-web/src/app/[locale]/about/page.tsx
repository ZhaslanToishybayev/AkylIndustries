import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "About Akyl Industries — DefenseTech Company",
  description: "Akyl Industries is Kazakhstan's leading autonomous defense systems company. Founded 2021. Specializing in AI combat systems, swarm intelligence, and autonomous platforms for national defense.",
  openGraph: {
    title: "About Akyl Industries — DefenseTech Company",
    description: "Kazakhstan's leading autonomous defense systems company. AI • Swarm Systems • National Security.",
    type: "website",
  },
};

const TIMELINE = [
  { year: "2021", event: "Основание Akyl Industries. Первые исследования в области автономной навигации." },
  { year: "2022", event: "Первый прототип FPV AI дрона. Начало работы с Министерством обороны РК." },
  { year: "2023", event: "Государственный контракт на разработку AI UAV-платформ. Открытие R&D центра в Алматы." },
  { year: "2024", event: "Запуск программы AI Tankette UGV. 6 параллельных проектов МО РК." },
  { year: "2025", event: "Роевые алгоритмы x32 агентов. Международная экспортная программа." },
  { year: "2026", event: "Передача серийных платформ МО РК. Целевой IPO." },
];

const LEADERSHIP = [
  { name: "Асет Нурланов", role: "CEO & Founder", bio: "15 лет в defence tech, ранее — НТЦ КВО, МО РК." },
  { name: "Данияр Сейткали", role: "CTO", bio: "PhD AI/Robotics, MIT CSAIL Alumni, 12 патентов." },
  { name: "Айгерим Жакупова", role: "COO", bio: "Военная логистика, контрактное управление МО." },
  { name: "Тимур Абенов", role: "Chief Defense Liaison", bio: "Бригадный генерал в отставке, МО РК 20 лет." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="Company"
        title="О компании"
        subtitle="Akyl Industries — первая казахстанская defence-tech компания полного цикла разработки автономных систем."
        badge="tech"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <ScrollReveal>
              <div
                className="p-8 rounded-lg h-full"
                style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
              >
                <h2
                  className="text-xs tracking-widest uppercase mb-5"
                  style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                >
                  Миссия
                </h2>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "rgba(240,232,220,0.75)", fontFamily: "var(--font-commissioner)" }}
                >
                  Создавать автономные оборонные системы, обеспечивающие суверенитет и безопасность Казахстана — без зависимости от иностранных технологий и поставщиков.
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(240,232,220,0.6)", fontFamily: "var(--font-commissioner)" }}
                >
                  Мы строим первую в Центральной Азии экосистему defence-tech: от фундаментальных исследований AI до серийного производства боевых платформ и государственного развёртывания.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div
                className="p-8 rounded-lg h-full"
                style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
              >
                <h2
                  className="text-xs tracking-widest uppercase mb-5"
                  style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                >
                  Ценности
                </h2>
                <div className="space-y-4">
                  {[
                    ["Суверенитет", "Казахстанские технологии для казахстанской обороны."],
                    ["Совершенство", "Defense-grade качество в каждом компоненте и алгоритме."],
                    ["Скорость", "От прототипа до боевого применения за 90 дней."],
                    ["Секретность", "Защита государственных интересов — приоритет над всем."],
                  ].map(([title, desc]) => (
                    <div key={title} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: "#E6C77A" }} />
                      <div>
                        <span
                          className="text-xs font-semibold block mb-0.5"
                          style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                        >
                          {title}
                        </span>
                        <span
                          className="text-xs"
                          style={{ color: "rgba(240,232,220,0.55)", fontFamily: "var(--font-commissioner)" }}
                        >
                          {desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Timeline */}
          <ScrollReveal>
            <h2
              className="text-xs tracking-widest uppercase mb-8"
              style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
            >
              История компании
            </h2>
          </ScrollReveal>
          <div className="space-y-0 mb-20">
            {TIMELINE.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 0.06}>
                <div className="flex gap-6 items-start">
                  <div className="flex flex-col items-center shrink-0 w-16">
                    <div
                      className="text-xs font-bold"
                      style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
                    >
                      {item.year}
                    </div>
                    {i < TIMELINE.length - 1 && (
                      <div className="w-px my-2" style={{ backgroundColor: "rgba(230,199,122,0.15)", height: "40px" }} />
                    )}
                  </div>
                  <p
                    className="text-sm leading-relaxed pb-8"
                    style={{ color: "rgba(240,232,220,0.65)", fontFamily: "var(--font-commissioner)" }}
                  >
                    {item.event}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Leadership */}
          <ScrollReveal>
            <h2
              className="text-xs tracking-widest uppercase mb-8"
              style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
            >
              Руководство
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEADERSHIP.map((person, i) => (
              <ScrollReveal key={person.name} delay={i * 0.08}>
                <div
                  className="p-6 rounded-lg"
                  style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.08)" }}
                >
                  <div
                    className="w-12 h-12 rounded-full mb-4 flex items-center justify-center"
                    style={{ backgroundColor: "rgba(230,199,122,0.1)", border: "1px solid rgba(230,199,122,0.2)" }}
                  >
                    <span style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)", fontSize: "18px" }}>
                      {person.name[0]}
                    </span>
                  </div>
                  <h3
                    className="text-xs font-bold mb-1 leading-snug"
                    style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                  >
                    {person.name}
                  </h3>
                  <div
                    className="text-[11px] tracking-widest uppercase mb-3"
                    style={{ color: "#48C7D9", fontFamily: "var(--font-unbounded)" }}
                  >
                    {person.role}
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "rgba(240,232,220,0.5)", fontFamily: "var(--font-commissioner)" }}
                  >
                    {person.bio}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
