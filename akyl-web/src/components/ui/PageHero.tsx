import ClassifiedBadge from "./ClassifiedBadge";
import type { ComponentProps } from "react";

type Props = {
  label?: string;
  badge?: ComponentProps<typeof ClassifiedBadge>["variant"];
  title: string;
  subtitle?: string;
};

export default function PageHero({ label, badge, title, subtitle }: Props) {
  return (
    <section
      className="relative pt-32 pb-20 defense-grid"
      style={{ backgroundColor: "#120A04" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 30% 50%, rgba(230,199,122,0.05) 0%, transparent 70%)",
        }}
      />
      <div className="container relative z-10">
        <div className="flex flex-col gap-4 max-w-3xl">
          <div className="flex items-center gap-3 flex-wrap">
            {label && (
              <>
                <div className="w-6 h-px" style={{ backgroundColor: "#E6C77A" }} />
                <span
                  className="text-[10px] tracking-[0.3em] uppercase"
                  style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
                >
                  {label}
                </span>
              </>
            )}
            {badge && <ClassifiedBadge variant={badge} />}
          </div>
          <h1
            className="font-bold leading-tight"
            style={{
              color: "#F0E8DC",
              fontFamily: "var(--font-unbounded)",
              lineHeight: 1.05,
              fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="text-base leading-relaxed max-w-2xl"
              style={{ color: "rgba(240,232,220,0.6)", fontFamily: "var(--font-commissioner)" }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
