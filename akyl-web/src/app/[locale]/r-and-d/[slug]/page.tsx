import { notFound } from "next/navigation";
import { getRndDirection, RND_DIRECTIONS } from "@/lib/rnd";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return RND_DIRECTIONS.map((d) => ({ slug: d.slug }));
}

function TrlBar({ trl }: { trl: number }) {
  const labels = ["Basic", "Concept", "Proof", "Lab", "Demo", "Proto", "System", "Qualified", "Deployed"];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-1">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 h-2 rounded-sm transition-all"
            style={{
              backgroundColor: i < trl ? "#E6C77A" : "rgba(230,199,122,0.1)",
            }}
          />
        ))}
      </div>
      <div className="flex justify-between">
        <span
          className="text-[11px] tracking-widest"
          style={{ color: "rgba(240,232,220,0.3)", fontFamily: "var(--font-unbounded)" }}
        >
          TRL 1
        </span>
        <span
          className="text-[11px] tracking-widest"
          style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
        >
          TRL {trl} — {labels[trl - 1]}
        </span>
        <span
          className="text-[11px] tracking-widest"
          style={{ color: "rgba(240,232,220,0.3)", fontFamily: "var(--font-unbounded)" }}
        >
          TRL 9
        </span>
      </div>
    </div>
  );
}

export default async function RndDirectionPage({ params }: Props) {
  const { slug } = await params;
  const dir = getRndDirection(slug);
  if (!dir) notFound();

  return (
    <>
      <PageHero
        label={dir.code}
        title={dir.nameRu}
        subtitle={dir.tagline}
        badge={dir.badge}
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <ScrollReveal>
                <div
                  className="p-8 rounded-lg"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230, 199, 122, 0.1)",
                  }}
                >
                  <h2
                    className="text-xs tracking-widest uppercase mb-4"
                    style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                  >
                    Описание направления
                  </h2>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "rgba(240,232,220,0.75)", fontFamily: "var(--font-commissioner)" }}
                  >
                    {dir.description}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <div
                  className="p-8 rounded-lg"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230, 199, 122, 0.1)",
                  }}
                >
                  <h2
                    className="text-xs tracking-widest uppercase mb-6"
                    style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                  >
                    Области исследований
                  </h2>
                  <ul className="space-y-4">
                    {dir.researchAreas.map((area, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                          style={{ backgroundColor: "#E6C77A" }}
                        />
                        <span
                          className="text-sm leading-relaxed"
                          style={{ color: "rgba(240,232,220,0.75)", fontFamily: "var(--font-commissioner)" }}
                        >
                          {area}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {/* TRL Progress */}
              <ScrollReveal delay={0.15}>
                <div
                  className="p-8 rounded-lg"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230, 199, 122, 0.1)",
                  }}
                >
                  <h2
                    className="text-xs tracking-widest uppercase mb-6"
                    style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                  >
                    Уровень готовности технологии (TRL)
                  </h2>
                  <TrlBar trl={dir.trl} />
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div>
              <ScrollReveal delay={0.2}>
                <div
                  className="p-6 rounded-lg sticky top-28"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230, 199, 122, 0.1)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-6 flex-wrap">
                    <ClassifiedBadge variant={dir.badge} />
                    <span
                      className="text-[11px] tracking-widest uppercase px-2 py-0.5 rounded"
                      style={{
                        color: "#48C7D9",
                        backgroundColor: "rgba(72,199,217,0.08)",
                        border: "1px solid rgba(72,199,217,0.2)",
                        fontFamily: "var(--font-unbounded)",
                      }}
                    >
                      {dir.tag}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="py-3 border-b" style={{ borderColor: "rgba(230,199,122,0.06)" }}>
                      <div
                        className="text-[11px] tracking-widest uppercase mb-1"
                        style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
                      >
                        Публикации
                      </div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
                      >
                        {dir.publications}
                      </div>
                    </div>

                    <div className="py-3 border-b" style={{ borderColor: "rgba(230,199,122,0.06)" }}>
                      <div
                        className="text-[11px] tracking-widest uppercase mb-1"
                        style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
                      >
                        Патентов
                      </div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
                      >
                        {dir.patents}
                      </div>
                    </div>

                    <div className="py-3">
                      <div
                        className="text-[11px] tracking-widest uppercase mb-1"
                        style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-unbounded)" }}
                      >
                        TRL
                      </div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
                      >
                        {dir.trl}/9
                      </div>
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
