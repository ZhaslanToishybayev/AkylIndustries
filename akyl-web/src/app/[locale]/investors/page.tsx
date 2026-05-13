import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Investor Relations | Akyl Industries",
  description: "Investment opportunities in Kazakhstan's leading DefenseTech company. Autonomous systems, AI battlefield platforms, and national security technology.",
  openGraph: {
    title: "Investor Relations | Akyl Industries",
    description: "Investment opportunities in Kazakhstan's leading DefenseTech company.",
    type: "website",
  },
};

const INVESTOR_FIELDS = [
  { name: "fund", label: "Фонд / компания", type: "text" as const, required: true },
  { name: "name", label: "Контактное лицо", type: "text" as const, required: true },
  { name: "email", label: "E-mail", type: "email" as const, required: true },
  { name: "phone", label: "Телефон", type: "tel" as const },
  {
    name: "type",
    label: "Тип инвестора",
    type: "select" as const,
    required: true,
    options: [
      "Венчурный фонд",
      "Суверенный фонд",
      "Государственное инвестирование",
      "Стратегический корпоративный инвестор",
      "Family office / HNI",
      "Defense prime-компания",
    ],
  },
  {
    name: "stage",
    label: "Интересующая стадия",
    type: "select" as const,
    options: [
      "Серия A (текущий раунд)",
      "Серия B",
      "Pre-IPO",
      "Стратегическое поглощение",
    ],
  },
  { name: "ticket", label: "Размер инвестиции (USD)", type: "text" as const },
  { name: "message", label: "Сообщение", type: "textarea" as const },
];

const METRICS = [
  { value: "8+", label: "Гос. контрактов" },
  { value: "$12M+", label: "Портфель проектов" },
  { value: "3x", label: "Рост выручки г/г" },
  { value: "2026", label: "Целевой IPO" },
];

export default function InvestorsPage() {
  return (
    <>
      <PageHero
        label="Investor Relations"
        title="Инвесторам"
        subtitle="Первая казахстанская defense-tech компания полного цикла с государственными контрактами МО РК."
        badge="tech"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          {/* Key metrics */}
          <ScrollReveal>
            <div
              className="grid grid-cols-2 lg:grid-cols-4 gap-px mb-16 rounded-lg overflow-hidden"
              style={{ backgroundColor: "rgba(230,199,122,0.08)" }}
            >
              {METRICS.map((m) => (
                <div
                  key={m.label}
                  className="py-8 text-center"
                  style={{ backgroundColor: "#0E0703" }}
                >
                  <div
                    className="text-3xl font-bold mb-1"
                    style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
                  >
                    {m.value}
                  </div>
                  <div
                    className="text-[11px] tracking-widest uppercase"
                    style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
                  >
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Investment case */}
            <ScrollReveal>
              <div className="flex flex-col gap-6">
                <div
                  className="p-8 rounded-lg"
                  style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
                >
                  <h2
                    className="text-xs tracking-widest uppercase mb-5"
                    style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                  >
                    Инвестиционный тезис
                  </h2>
                  <ul className="space-y-4">
                    {[
                      "Первая казахстанская компания с контрактами МО на автономные системы",
                      "Уникальные проприетарные AI-алгоритмы наведения и роевого управления",
                      "Растущий рынок: оборонный бюджет РК +18% г/г",
                      "Экспортный потенциал: CASIA, MENA, Африка",
                      "Государственная поддержка и protection from foreign competition",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: "#E6C77A" }} />
                        <span
                          className="text-sm leading-relaxed"
                          style={{ color: "rgba(240,232,220,0.7)", fontFamily: "var(--font-commissioner)" }}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            {/* Form */}
            <ScrollReveal delay={0.1}>
              <div
                className="p-8 rounded-lg"
                style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
              >
                <h2
                  className="text-xs tracking-widest uppercase mb-6"
                  style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                >
                  Запрос информации
                </h2>
                <ContactForm fields={INVESTOR_FIELDS} submitLabel="Запросить материалы" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
