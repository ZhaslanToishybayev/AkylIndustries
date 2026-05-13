import { notFound } from "next/navigation";
import { getCapability, CAPABILITIES } from "@/lib/capabilities";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return CAPABILITIES.map((c) => ({ slug: c.slug }));
}

export default async function CapabilityPage({ params }: Props) {
  const { slug } = await params;
  const cap = getCapability(slug);
  if (!cap) notFound();

  return (
    <>
      <PageHero
        label={cap.code}
        title={cap.nameRu}
        subtitle={cap.summary}
        badge={cap.badge}
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container max-w-4xl">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-10">
              <span
                className="text-[11px] tracking-widest uppercase px-3 py-1 rounded"
                style={{
                  color: "#48C7D9",
                  backgroundColor: "rgba(72,199,217,0.08)",
                  border: "1px solid rgba(72,199,217,0.2)",
                  fontFamily: "var(--font-unbounded)",
                }}
              >
                {cap.tag}
              </span>
              <ClassifiedBadge variant={cap.badge} />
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
                Технические возможности
              </h2>
              <ul className="space-y-4">
                {cap.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                      style={{ backgroundColor: "#E6C77A" }}
                    />
                    <span
                      className="text-sm leading-relaxed"
                      style={{ color: "rgba(240,232,220,0.75)", fontFamily: "var(--font-commissioner)" }}
                    >
                      {detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
