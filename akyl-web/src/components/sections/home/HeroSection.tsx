"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import CTAButton from "@/components/ui/CTAButton";

export default function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section
      className="relative min-h-screen flex items-center defense-grid overflow-hidden"
      style={{ backgroundColor: "#120A04" }}
    >
      {/* Radial glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 40% 50%, rgba(230,199,122,0.07) 0%, transparent 65%)",
        }}
      />
      {/* Tech corner accent */}
      <div
        className="absolute top-1/3 right-0 w-96 h-96 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at right, rgba(72,199,217,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 pt-28 pb-24">
        <div className="max-w-4xl">

          {/* Label row */}
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="w-8 h-px" style={{ backgroundColor: "#E6C77A" }} />
            <span
              className="text-[10px] tracking-[0.35em] uppercase"
              style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
            >
              Akyl Industries · DefenseTech
            </span>
          </motion.div>

          {/* Main title */}
          <motion.h1
            className="font-bold mb-6 leading-none"
            style={{
              color: "#F0E8DC",
              fontFamily: "var(--font-unbounded)",
              fontSize: "clamp(3rem, 6.5vw, 6.5rem)",
              lineHeight: 1.03,
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {t("title")}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="mb-12 tracking-widest uppercase"
            style={{
              color: "rgba(240, 232, 220, 0.45)",
              fontFamily: "var(--font-commissioner)",
              fontSize: "clamp(0.75rem, 1.1vw, 0.95rem)",
              letterSpacing: "0.2em",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {t("subtitle")}
          </motion.p>

          {/* CTA row */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <CTAButton href="/partnerships" variant="primary">
              {t("cta_partnership")}
            </CTAButton>
            <CTAButton href="/programs" variant="secondary">
              {t("cta_program")}
            </CTAButton>
            <CTAButton href="/government" variant="ghost">
              {t("cta_gov")}
            </CTAButton>
          </motion.div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <div className="w-px h-12" style={{ background: "linear-gradient(to bottom, rgba(230,199,122,0.6), transparent)" }} />
        </motion.div>
      </div>
    </section>
  );
}
