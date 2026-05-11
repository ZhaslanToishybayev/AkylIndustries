import { notFound } from "next/navigation";
import { getSystem, SYSTEMS } from "@/lib/systems";
import { getCapability } from "@/lib/capabilities";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Link } from "@/i18n/navigation";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return SYSTEMS.map((s) => ({ slug: s.slug }));
}

const STATUS_LABEL: Record<string, string> = {
  active: "Активна",
  testing: "Испытания",
  development: "Разработка",
};

export default async function SystemPage({ params }: Props) {
  const { slug } = await params;
  const sys = getSystem(slug);
  if (!sys) notFound();

  const relatedCaps = sys.capabilities.map(getCapability).filter(Boolean);

  return (
    <>
      <PageHero
        label={sys.code}
        title={sys.nameRu}
        subtitle={sys.tagline}
        badge={sys.badge}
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
                    Описание системы
                  </h2>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "rgba(240,232,220,0.75)", fontFamily: "var(--font-commissioner)" }}
                  >
                    {sys.description}
                  </p>
                </div>
              </ScrollReveal>

              {/* Related capabilities */}
              {relatedCaps.length > 0 && (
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
                      Ключевые компетенции
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {relatedCaps.map((cap) => cap && (
                        <Link key={cap.slug} href={`/capabilities/${cap.slug}`}>
                          <div
                            className="p-4 rounded transition-all duration-200 cursor-pointer"
                            style={{
                              backgroundColor: "#120A04",
                              border: "1px solid rgba(72,199,217,0.15)",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = "rgba(72,199,217,0.4)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = "rgba(72,199,217,0.15)";
                            }}
                          >
                            <span
                              className="text-[9px] tracking-widest uppercase block mb-1"
                              style={{ color: "#48C7D9", fontFamily: "var(--font-unbounded)" }}
                            >
                              {cap.tag}
                            </span>
                            <span
                              className="text-xs font-semibold"
                              style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                            >
                              {cap.nameRu}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              )}
            </div>

            {/* Specs sidebar */}
            <div className="flex flex-col gap-6">
              <ScrollReveal delay={0.15}>
                <div
                  className="p-6 rounded-lg"
                  style={{
                    backgroundColor: "#1C0F07",
                    border: "1px solid rgba(230, 199, 122, 0.1)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <ClassifiedBadge variant={sys.badge} />
                    <span
                      className="text-[9px] tracking-widest uppercase px-2 py-0.5 rounded"
                      style={{
                        color: "#48C7D9",
                        backgroundColor: "rgba(72,199,217,0.08)",
                        border: "1px solid rgba(72,199,217,0.2)",
                        fontFamily: "var(--font-unbounded)",
                      }}
                    >
                      {sys.tag}
                    </span>
                  </div>

                  <h2
                    className="text-xs tracking-widest uppercase mb-4"
                    style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
                  >
                    Характеристики
                  </h2>

                  <div className="space-y-3">
                    {sys.specs.map((spec) => (
                      <div key={spec.label} className="flex justify-between items-center py-2 border-b" style={{ borderColor: "rgba(230,199,122,0.06)" }}>
                        <span
                          className="text-[10px] tracking-wide"
                          style={{ color: "rgba(240,232,220,0.4)", fontFamily: "var(--font-commissioner)" }}
                        >
                          {spec.label}
                        </span>
                        <span
                          className="text-xs font-semibold"
                          style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
                        >
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: sys.status === "active" ? "#4CAF82" : sys.status === "testing" ? "#E6C77A" : "#48C7D9",
                      }}
                    />
                    <span
                      className="text-[9px] tracking-widest uppercase"
                      style={{
                        color: sys.status === "active" ? "#4CAF82" : sys.status === "testing" ? "#E6C77A" : "#48C7D9",
                        fontFamily: "var(--font-unbounded)",
                      }}
                    >
                      {STATUS_LABEL[sys.status]}
                    </span>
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
