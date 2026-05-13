"use client";

import { CAPABILITIES } from "@/lib/capabilities";
import ClassifiedBadge from "@/components/ui/ClassifiedBadge";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Link } from "@/i18n/navigation";

export default function CapabilitiesPageClient() {
  return (
    <>
      <PageHero
        label="Core Capabilities"
        title="12 направлений компетенций"
        subtitle="Технологическая база Akyl Industries — от Edge AI до квантово-устойчивых коммуникаций."
        badge="tech"
      />

      <section className="py-20" style={{ backgroundColor: "#0E0703" }}>
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, i) => (
              <ScrollReveal key={cap.slug} delay={i * 0.05}>
                <Link href={`/capabilities/${cap.slug}`}>
                  <div
                    className="p-8 rounded-lg h-full transition-all duration-300 flex flex-col gap-4 cursor-pointer"
                    style={{
                      backgroundColor: "#1C0F07",
                      border: "1px solid rgba(230, 199, 122, 0.08)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.3)";
                      e.currentTarget.style.backgroundColor = "#231308";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(230, 199, 122, 0.08)";
                      e.currentTarget.style.backgroundColor = "#1C0F07";
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[11px] tracking-widest"
                        style={{ color: "rgba(230,199,122,0.4)", fontFamily: "var(--font-unbounded)" }}
                      >
                        {cap.code}
                      </span>
                      <ClassifiedBadge variant={cap.badge} />
                    </div>
                    <div>
                      <span
                        className="text-[11px] tracking-widest uppercase px-2 py-0.5 rounded"
                        style={{
                          color: "#48C7D9",
                          backgroundColor: "rgba(72,199,217,0.08)",
                          border: "1px solid rgba(72,199,217,0.2)",
                          fontFamily: "var(--font-unbounded)",
                        }}
                      >
                        {cap.tag}
                      </span>
                    </div>
                    <h3
                      className="text-base font-bold leading-snug"
                      style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
                    >
                      {cap.nameRu}
                    </h3>
                    <p
                      className="text-sm leading-relaxed flex-1"
                      style={{ color: "rgba(240,232,220,0.65)", fontFamily: "var(--font-commissioner)" }}
                    >
                      {cap.summary}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
