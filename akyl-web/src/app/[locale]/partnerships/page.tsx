import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Strategic Partnerships | Akyl Industries",
  description: "Defense contractor partnerships, industrial alliances, and export cooperation with Akyl Industries. Join the Kazakhstan defense technology ecosystem.",
  openGraph: {
    title: "Strategic Partnerships | Akyl Industries",
    description: "Defense contractor partnerships and strategic alliances.",
    type: "website",
  },
};

const PARTNER_FIELDS = [
  { name: "company", label: "Компания", type: "text" as const, required: true },
  { name: "country", label: "Страна", type: "text" as const, required: true },
  { name: "name", label: "Контактное лицо", type: "text" as const, required: true },
  { name: "email", label: "E-mail", type: "email" as const, required: true },
  { name: "phone", label: "Телефон", type: "tel" as const },
  {
    name: "type",
    label: "Тип партнёрства",
    type: "select" as const,
    required: true,
    options: [
      "Промышленный партнёр (производство компонентов)",
      "Технологический партнёр (совместная разработка)",
      "Дистрибьютор (международный рынок)",
      "Системный интегратор",
      "Академический / R&D партнёр",
      "Инвестиционное партнёрство",
    ],
  },
  { name: "capabilities", label: "Ключевые компетенции компании", type: "textarea" as const, required: true },
  { name: "proposal", label: "Предложение о сотрудничестве", type: "textarea" as const },
];

const PARTNER_TYPES = [
  {
    title: "Производственные партнёры",
    desc: "Казахстанские и международные производители компонентов для локализации производства платформ.",
    icon: "⬡",
  },
  {
    title: "Технологические альянсы",
    desc: "Совместная разработка специализированных subsystem: сенсоры, двигатели, коммуникации, ПО.",
    icon: "◈",
  },
  {
    title: "Международные дистрибьюторы",
    desc: "Партнёры для продвижения на рынках CASIA, MENA, Африка в рамках государственного экспорта.",
    icon: "◉",
  },
  {
    title: "Академические партнёры",
    desc: "Университеты и НИИ для совместных исследований и подготовки defense-инженеров.",
    icon: "⬟",
  },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        label="Strategic Partnerships"
        title="Стратегические партнёрства"
        subtitle="Промышленные и технологические альянсы для создания экосистемы казахстанского defense-tech."
        badge="tech"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          {/* Partner types */}
          <ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
              {PARTNER_TYPES.map((pt) => (
                <div
                  key={pt.title}
                  className="p-6 rounded-lg"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230,199,122,0.08)",
                  }}
                >
                  <div className="text-xl mb-3" style={{ color: "#E6C77A" }}>{pt.icon}</div>
                  <h3
                    className="text-xs font-bold mb-2 leading-snug"
                    style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                  >
                    {pt.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "rgba(240,232,220,0.5)", fontFamily: "var(--font-commissioner)" }}
                  >
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Form */}
          <div className="max-w-2xl mx-auto">
            <ScrollReveal delay={0.1}>
              <div
                className="p-8 rounded-lg"
                style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
              >
                <h2
                  className="text-xs tracking-widest uppercase mb-6"
                  style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                >
                  Предложение о партнёрстве
                </h2>
                <ContactForm fields={PARTNER_FIELDS} submitLabel="Отправить предложение" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
