import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Secure Contact | Akyl Industries",
  description: "Contact Akyl Industries. Headquarters: Astana. R&D Center: Almaty. Defense contracts, strategic partnerships, and investor relations.",
  openGraph: {
    title: "Secure Contact | Akyl Industries",
    description: "Headquarters: Astana. R&D Center: Almaty.",
    type: "website",
  },
};

const CONTACT_FIELDS = [
  { name: "name", label: "Имя", type: "text" as const, required: true },
  { name: "email", label: "E-mail", type: "email" as const, required: true },
  { name: "org", label: "Организация", type: "text" as const },
  {
    name: "topic",
    label: "Тема обращения",
    type: "select" as const,
    required: true,
    options: [
      "Государственные контракты",
      "Технологическое партнёрство",
      "Инвестиции",
      "Пресса / СМИ",
      "Трудоустройство",
      "Общий вопрос",
    ],
  },
  { name: "message", label: "Сообщение", type: "textarea" as const, required: true },
];

const OFFICES = [
  {
    city: "Астана",
    role: "Штаб-квартира",
    address: "ул. Мангілік Ел, 55, Есиль",
    phone: "+7 (727) XXX-XX-XX",
    email: "info@akyl.industries",
  },
  {
    city: "Алматы",
    role: "R&D Центр",
    address: "пр. Аль-Фараби, 71",
    phone: "+7 (727) XXX-XX-XX",
    email: "rnd@akyl.industries",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Secure Contact"
        title="Связаться с нами"
        subtitle="Штаб-квартира: Астана. R&D центр: Алматы."
        badge="tech"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Offices */}
            <div className="flex flex-col gap-6">
              {OFFICES.map((office, i) => (
                <ScrollReveal key={office.city} delay={i * 0.1}>
                  <div
                    className="p-7 rounded-lg"
                    style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <h3
                        className="text-sm font-bold"
                        style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                      >
                        {office.city}
                      </h3>
                      <span
                        className="text-[11px] tracking-widest uppercase px-2 py-0.5 rounded"
                        style={{
                          color: "#48C7D9",
                          backgroundColor: "rgba(72,199,217,0.08)",
                          border: "1px solid rgba(72,199,217,0.2)",
                          fontFamily: "var(--font-unbounded)",
                        }}
                      >
                        {office.role}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {[
                        { label: "Адрес", value: office.address },
                        { label: "Телефон", value: office.phone },
                        { label: "E-mail", value: office.email },
                      ].map((row) => (
                        <div key={row.label}>
                          <div
                            className="text-[11px] tracking-widest uppercase mb-0.5"
                            style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
                          >
                            {row.label}
                          </div>
                          <div
                            className="text-sm"
                            style={{ color: "rgba(240,232,220,0.75)", fontFamily: "var(--font-commissioner)" }}
                          >
                            {row.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Form */}
            <ScrollReveal delay={0.15}>
              <div
                className="p-8 rounded-lg"
                style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
              >
                <h2
                  className="text-xs tracking-widest uppercase mb-6"
                  style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                >
                  Написать нам
                </h2>
                <ContactForm fields={CONTACT_FIELDS} />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
