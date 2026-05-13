"use client";

import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";

const OPENINGS = [
  {
    title: "Senior AI/ML Engineer — Autonomous Systems",
    dept: "R&D",
    location: "Алматы",
    type: "Полная занятость",
    desc: "Разработка нейросетевых алгоритмов для автономного управления UAV/UGV в реальном времени.",
  },
  {
    title: "Embedded Systems Engineer",
    dept: "Hardware",
    location: "Алматы",
    type: "Полная занятость",
    desc: "Разработка firmware для edge-AI модулей на базе NVIDIA Jetson и custom FPGA.",
  },
  {
    title: "Defense Software Engineer — C2 Systems",
    dept: "Software",
    location: "Астана",
    type: "Полная занятость",
    desc: "Разработка Mission Core OS: тактические C2 системы, шифрование, тактические интерфейсы.",
  },
  {
    title: "Robotics Engineer — UGV Platforms",
    dept: "Robotics",
    location: "Алматы",
    type: "Полная занятость",
    desc: "Проектирование механических платформ UGV, интеграция сенсоров и моторных систем.",
  },
  {
    title: "Defense Test & Evaluation Engineer",
    dept: "QA/Testing",
    location: "Балхаш",
    type: "Полная занятость",
    desc: "Проведение полевых испытаний UAV/UGV систем на военных полигонах.",
  },
];

const APPLY_FIELDS = [
  { name: "name", label: "ФИО", type: "text" as const, required: true },
  { name: "email", label: "E-mail", type: "email" as const, required: true },
  { name: "phone", label: "Телефон", type: "tel" as const },
  { name: "position", label: "Интересующая позиция", type: "text" as const, required: true },
  { name: "experience", label: "Лет опыта", type: "text" as const },
  { name: "message", label: "Краткое сопроводительное письмо", type: "textarea" as const, required: true },
];

export default function CareersPageClient() {
  return (
    <>
      <PageHero
        label="Careers"
        title="Карьера в Akyl Industries"
        subtitle="Строим оборонные технологии будущего. Ищем лучших инженеров Казахстана."
        badge="tech"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          {/* Openings */}
          <ScrollReveal>
            <h2
              className="text-xs tracking-widest uppercase mb-8"
              style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
            >
              Открытые позиции
            </h2>
          </ScrollReveal>
          <div className="flex flex-col gap-3 mb-16">
            {OPENINGS.map((job, i) => (
              <ScrollReveal key={job.title} delay={i * 0.06}>
                <div
                  className="p-8 rounded-lg transition-all duration-300"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230,199,122,0.08)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(230,199,122,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(230,199,122,0.08)";
                  }}
                >
                  <div className="flex flex-wrap items-start gap-4 justify-between">
                    <div className="flex-1">
                      <h3
                        className="text-sm font-bold mb-2 leading-snug"
                        style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                      >
                        {job.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "rgba(240,232,220,0.55)", fontFamily: "var(--font-commissioner)" }}
                      >
                        {job.desc}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 shrink-0">
                      {[job.dept, job.location, job.type].map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] tracking-widest uppercase px-2 py-0.5 rounded"
                          style={{
                            color: "rgba(240,232,220,0.65)",
                            backgroundColor: "rgba(240,232,220,0.04)",
                            border: "1px solid rgba(240,232,220,0.1)",
                            fontFamily: "var(--font-unbounded)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Application form */}
          <div className="max-w-2xl mx-auto">
            <ScrollReveal>
              <div
                className="p-8 rounded-lg"
                style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
              >
                <h2
                  className="text-xs tracking-widest uppercase mb-6"
                  style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                >
                  Отправить резюме
                </h2>
                <ContactForm fields={APPLY_FIELDS} submitLabel="Отправить заявку" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
