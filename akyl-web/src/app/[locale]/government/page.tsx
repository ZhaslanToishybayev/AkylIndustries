import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Government Relations | Akyl Industries",
  description: "Strategic defense cooperation with the Ministry of Defence and government agencies of Kazakhstan. Defense contracts, joint R&D programs, and national security systems.",
  openGraph: {
    title: "Government Relations | Akyl Industries",
    description: "Strategic defense cooperation and government relations for national security programs.",
    type: "website",
  },
};

const GOV_FIELDS = [
  { name: "org", label: "Организация / ведомство", type: "text" as const, required: true },
  { name: "position", label: "Должность", type: "text" as const, required: true },
  { name: "name", label: "ФИО", type: "text" as const, required: true },
  { name: "email", label: "Корпоративный e-mail", type: "email" as const, required: true },
  { name: "phone", label: "Контактный телефон", type: "tel" as const },
  {
    name: "interest",
    label: "Направление сотрудничества",
    type: "select" as const,
    required: true,
    options: [
      "UAV/FPV системы",
      "Наземные автономные платформы (UGV)",
      "Противодроновые системы",
      "Системы разминирования",
      "C2 / Mission Planning",
      "Роевые системы",
      "Defense R&D партнёрство",
      "Другое",
    ],
  },
  { name: "message", label: "Запрос / комментарий", type: "textarea" as const },
];

const CONTACTS = [
  { label: "Государственные контракты", value: "gov@akyl.industries" },
  { label: "Телефон", value: "+7 (727) XXX-XX-XX" },
  { label: "Адрес", value: "г. Астана, Казахстан" },
];

export default function GovernmentPage() {
  return (
    <>
      <PageHero
        label="Government Relations"
        title="Государственное взаимодействие"
        subtitle="Стратегическое партнёрство с Министерством обороны и государственными структурами РК."
        badge="classified"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: info */}
            <div className="flex flex-col gap-8">
              <ScrollReveal>
                <div
                  className="p-8 rounded-lg"
                  style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
                >
                  <h2
                    className="text-xs tracking-widest uppercase mb-4"
                    style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                  >
                    Форматы взаимодействия
                  </h2>
                  <ul className="space-y-4">
                    {[
                      "Государственные контракты на разработку и поставку систем",
                      "Совместные НИОКР с МО РК и силовыми структурами",
                      "Пилотные программы испытаний на полигонах МО",
                      "Трансфер технологий и локализация производства",
                      "Обучение и подготовка военного персонала",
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
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <div
                  className="p-8 rounded-lg"
                  style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
                >
                  <h2
                    className="text-xs tracking-widest uppercase mb-5"
                    style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                  >
                    Контакты
                  </h2>
                  <div className="flex flex-col gap-4">
                    {CONTACTS.map((c) => (
                      <div key={c.label} className="flex flex-col gap-1">
                        <span
                          className="text-[11px] tracking-widest uppercase"
                          style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
                        >
                          {c.label}
                        </span>
                        <span
                          className="text-sm"
                          style={{ color: "#F0E8DC", fontFamily: "var(--font-commissioner)" }}
                        >
                          {c.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: form */}
            <ScrollReveal delay={0.15}>
              <div
                className="p-8 rounded-lg"
                style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
              >
                <h2
                  className="text-xs tracking-widest uppercase mb-6"
                  style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                >
                  Запрос на взаимодействие
                </h2>
                <ContactForm fields={GOV_FIELDS} submitLabel="Направить запрос" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
