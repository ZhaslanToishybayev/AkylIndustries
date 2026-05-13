import { notFound } from "next/navigation";
import { getProject, PROJECTS } from "@/lib/projects";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

const STATUS_CONFIG = {
  active: { label: "Активен", color: "#4CAF82" },
  completed: { label: "Завершён", color: "#E6C77A" },
  planning: { label: "Планирование", color: "#48C7D9" },
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const proj = getProject(slug);
  if (!proj) notFound();

  const doneCount = proj.milestones.filter((m) => m.done).length;
  const progress = Math.round((doneCount / proj.milestones.length) * 100);

  return (
    <>
      <PageHero
        label={proj.code}
        title={proj.nameRu}
        subtitle={proj.objective}
        badge={proj.badge}
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <ScrollReveal>
                <div
                  className="p-8 rounded-lg"
                  style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
                >
                  <h2
                    className="text-xs tracking-widest uppercase mb-4"
                    style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                  >
                    Описание проекта
                  </h2>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "rgba(240,232,220,0.75)", fontFamily: "var(--font-commissioner)" }}
                  >
                    {proj.description}
                  </p>
                </div>
              </ScrollReveal>

              {/* Milestones */}
              <ScrollReveal delay={0.1}>
                <div
                  className="p-8 rounded-lg"
                  style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2
                      className="text-xs tracking-widest uppercase"
                      style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                    >
                      Дорожная карта
                    </h2>
                    <span
                      className="text-xs"
                      style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
                    >
                      {progress}%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div
                    className="h-1 rounded-full mb-8 overflow-hidden"
                    style={{ backgroundColor: "rgba(230,199,122,0.1)" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${progress}%`,
                        backgroundColor: "#E6C77A",
                      }}
                    />
                  </div>

                  <div className="space-y-0">
                    {proj.milestones.map((ms, i) => (
                      <div key={i} className="flex gap-4 items-start">
                        <div className="flex flex-col items-center">
                          <div
                            className="w-3 h-3 rounded-full shrink-0 mt-0.5"
                            style={{
                              backgroundColor: ms.done ? "#E6C77A" : "rgba(230,199,122,0.2)",
                              border: ms.done ? "none" : "1px solid rgba(230,199,122,0.3)",
                            }}
                          />
                          {i < proj.milestones.length - 1 && (
                            <div
                              className="w-px flex-1 my-1"
                              style={{
                                backgroundColor: ms.done ? "rgba(230,199,122,0.3)" : "rgba(230,199,122,0.1)",
                                minHeight: "24px",
                              }}
                            />
                          )}
                        </div>
                        <div className="pb-6">
                          <span
                            className="text-[11px] tracking-widest block mb-1"
                            style={{
                              color: ms.done ? "rgba(230,199,122,0.6)" : "rgba(240,232,220,0.25)",
                              fontFamily: "var(--font-unbounded)",
                            }}
                          >
                            {ms.date}
                          </span>
                          <span
                            className="text-xs"
                            style={{
                              color: ms.done ? "#F0E8DC" : "rgba(240,232,220,0.4)",
                              fontFamily: "var(--font-commissioner)",
                            }}
                          >
                            {ms.title}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div>
              <ScrollReveal delay={0.15}>
                <div
                  className="p-6 rounded-lg sticky top-28 flex flex-col gap-5"
                  style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
                >
                  <div className="flex items-center gap-3 flex-wrap">
                    <ClassifiedBadge variant={proj.badge} />
                    <div className="flex items-center gap-1.5">
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: STATUS_CONFIG[proj.status].color }}
                      />
                      <span
                        className="text-[11px] tracking-widest uppercase"
                        style={{ color: STATUS_CONFIG[proj.status].color, fontFamily: "var(--font-unbounded)" }}
                      >
                        {STATUS_CONFIG[proj.status].label}
                      </span>
                    </div>
                  </div>

                  <div className="border-t pt-4" style={{ borderColor: "rgba(230,199,122,0.08)" }}>
                    <div
                      className="text-[11px] tracking-widest uppercase mb-2"
                      style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
                    >
                      Программа
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "#48C7D9", fontFamily: "var(--font-unbounded)" }}
                    >
                      {proj.program}
                    </div>
                  </div>

                  <div className="border-t pt-4" style={{ borderColor: "rgba(230,199,122,0.08)" }}>
                    <div
                      className="text-[11px] tracking-widest uppercase mb-2"
                      style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
                    >
                      Сроки
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                    >
                      {proj.timeline}
                    </div>
                  </div>

                  <div className="border-t pt-4" style={{ borderColor: "rgba(230,199,122,0.08)" }}>
                    <div
                      className="text-[11px] tracking-widest uppercase mb-3"
                      style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
                    >
                      Партнёры
                    </div>
                    <div className="flex flex-col gap-2">
                      {proj.partners.map((p) => (
                        <span
                          key={p}
                          className="text-xs px-2 py-1 rounded"
                          style={{
                            color: "rgba(240,232,220,0.6)",
                            backgroundColor: "rgba(240,232,220,0.04)",
                            border: "1px solid rgba(240,232,220,0.1)",
                            fontFamily: "var(--font-commissioner)",
                          }}
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
