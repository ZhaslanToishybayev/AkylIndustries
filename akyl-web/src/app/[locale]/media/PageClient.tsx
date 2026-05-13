"use client";

import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";

const NEWS = [
  {
    date: "15 апр 2025",
    category: "Контракты",
    title: "Akyl Industries подписывает контракт с МО РК на поставку AI FPV платформ",
    excerpt: "Министерство обороны Республики Казахстан заключило контракт на поставку серийной партии автономных FPV-дронов с AI-наведением для нужд Вооружённых сил.",
  },
  {
    date: "02 мар 2025",
    category: "R&D",
    title: "Роевой алгоритм x32 агентов успешно прошёл полевые испытания",
    excerpt: "Система децентрализованной координации 32 UAV агентов продемонстрировала устойчивую работу в условиях GPS-denied среды и активного РЭБ-противодействия.",
  },
  {
    date: "18 янв 2025",
    category: "Партнёрства",
    title: "Стратегическое соглашение с Назарбаев Университетом о совместных R&D программах",
    excerpt: "Подписан меморандум о создании совместной исследовательской лаборатории в области AI и автономной робототехники для оборонного применения.",
  },
  {
    date: "05 дек 2024",
    category: "Технологии",
    title: "Запуск программы AI Tankette — первого казахстанского автономного UGV",
    excerpt: "Akyl Industries объявляет о начале программы разработки гусеничного автономного UGV для разведки и огневой поддержки. Программа финансируется МО РК.",
  },
  {
    date: "12 окт 2024",
    category: "События",
    title: "Akyl Industries на Kazakhstan Defence & Security Exhibition 2024",
    excerpt: "Компания представила прототипы FPV AI Platform и Mission Core OS на крупнейшей оборонной выставке Казахстана. Более 20 государственных делегаций ознакомились с разработками.",
  },
  {
    date: "03 авг 2024",
    category: "R&D",
    title: "Получен патент на алгоритм GPS-independent навигации для малых БПЛА",
    excerpt: "Запатентован проприетарный алгоритм навигации малоразмерных БПЛА в условиях полного отсутствия GNSS-сигнала с использованием visual odometry и IMU fusion.",
  },
];

const CATEGORIES = ["Все", "Контракты", "R&D", "Партнёрства", "Технологии", "События"];

export default function MediaPageClient() {
  return (
    <>
      <PageHero
        label="Media & Intelligence"
        title="Новости и медиа"
        subtitle="Официальные новости, пресс-релизы и публикации Akyl Industries."
        badge="tech"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          {/* Category filters */}
          <ScrollReveal>
            <div className="flex flex-wrap gap-2 mb-12">
              {CATEGORIES.map((cat, i) => (
                <button
                  key={cat}
                  className="px-3 py-1.5 rounded text-[10px] tracking-widest uppercase transition-all duration-200"
                  style={{
                    color: i === 0 ? "#E6C77A" : "rgba(240,232,220,0.45)",
                    backgroundColor: i === 0 ? "rgba(230,199,122,0.1)" : "transparent",
                    border: i === 0 ? "1px solid rgba(230,199,122,0.3)" : "1px solid rgba(240,232,220,0.1)",
                    fontFamily: "var(--font-unbounded)",
                    cursor: "pointer",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* News grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEWS.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.06}>
                <div
                  className="p-8 rounded-lg h-full flex flex-col gap-5 transition-all duration-300 cursor-pointer"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230,199,122,0.08)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(230,199,122,0.25)";
                    e.currentTarget.style.backgroundColor = "#231308";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(230,199,122,0.08)";
                    e.currentTarget.style.backgroundColor = "#1C0F07";
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="text-[9px] tracking-widest uppercase px-2 py-0.5 rounded"
                      style={{
                        color: "#48C7D9",
                        backgroundColor: "rgba(72,199,217,0.08)",
                        border: "1px solid rgba(72,199,217,0.2)",
                        fontFamily: "var(--font-unbounded)",
                      }}
                    >
                      {item.category}
                    </span>
                  </div>
                  <h3
                    className="text-sm font-bold leading-snug"
                    style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed flex-1"
                    style={{ color: "rgba(240,232,220,0.5)", fontFamily: "var(--font-commissioner)" }}
                  >
                    {item.excerpt}
                  </p>
                  <div
                    className="text-[10px] pt-3 border-t"
                    style={{
                      color: "rgba(240,232,220,0.3)",
                      borderColor: "rgba(230,199,122,0.08)",
                      fontFamily: "var(--font-commissioner)",
                    }}
                  >
                    {item.date}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
