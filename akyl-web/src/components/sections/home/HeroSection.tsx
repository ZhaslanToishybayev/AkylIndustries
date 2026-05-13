"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import CTAButton from "@/components/ui/CTAButton";

function TacticalViz() {
  return (
    <div className="absolute right-0 top-0 bottom-0 w-[52%] pointer-events-none overflow-hidden">
      <svg
        viewBox="0 0 600 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute right-[-80px] top-1/2 -translate-y-1/2 w-[620px] h-[700px] opacity-30"
      >
        {/* Outer ring */}
        <circle cx="300" cy="350" r="260" stroke="#E6C77A" strokeWidth="0.5" strokeDasharray="4 8" />
        {/* Mid ring */}
        <circle cx="300" cy="350" r="180" stroke="#48C7D9" strokeWidth="0.5" strokeDasharray="2 6" />
        {/* Inner ring */}
        <circle cx="300" cy="350" r="100" stroke="#E6C77A" strokeWidth="0.8" />
        {/* Core dot */}
        <circle cx="300" cy="350" r="4" fill="#E6C77A" />
        <circle cx="300" cy="350" r="10" stroke="#E6C77A" strokeWidth="0.8" />

        {/* Crosshair lines */}
        <line x1="300" y1="90" x2="300" y2="245" stroke="#48C7D9" strokeWidth="0.6" />
        <line x1="300" y1="455" x2="300" y2="610" stroke="#48C7D9" strokeWidth="0.6" />
        <line x1="40" y1="350" x2="195" y2="350" stroke="#48C7D9" strokeWidth="0.6" />
        <line x1="405" y1="350" x2="560" y2="350" stroke="#48C7D9" strokeWidth="0.6" />

        {/* Tick marks on outer ring */}
        {Array.from({ length: 36 }).map((_, i) => {
          const angle = (i * 10 * Math.PI) / 180;
          const r1 = i % 9 === 0 ? 248 : i % 3 === 0 ? 252 : 255;
          const r2 = 261;
          const x1 = 300 + r1 * Math.cos(angle);
          const y1 = 350 + r1 * Math.sin(angle);
          const x2 = 300 + r2 * Math.cos(angle);
          const y2 = 350 + r2 * Math.sin(angle);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#E6C77A" strokeWidth={i % 9 === 0 ? "1.5" : "0.6"} />;
        })}

        {/* Sweep arc */}
        <motion.path
          d="M300 350 L300 90 A260 260 0 0 1 541 490 Z"
          fill="url(#sweep)"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "300px 350px" }}
        />

        {/* Quadrant arcs */}
        <path d="M300 170 A180 180 0 0 1 480 350" stroke="#48C7D9" strokeWidth="0.4" strokeDasharray="3 5" />
        <path d="M120 350 A180 180 0 0 1 300 530" stroke="#48C7D9" strokeWidth="0.4" strokeDasharray="3 5" />

        {/* Target blips */}
        <motion.circle cx="420" cy="220" r="3" fill="#48C7D9"
          animate={{ opacity: [0, 1, 0.4, 1, 0] }}
          transition={{ duration: 4, delay: 1, repeat: Infinity }}
        />
        <motion.circle cx="420" cy="220" r="8" stroke="#48C7D9" strokeWidth="0.6" fill="none"
          animate={{ opacity: [0, 0.6, 0] }}
          transition={{ duration: 4, delay: 1, repeat: Infinity }}
        />
        <motion.circle cx="200" cy="430" r="3" fill="#E6C77A"
          animate={{ opacity: [0, 1, 0.4, 1, 0] }}
          transition={{ duration: 5, delay: 2.5, repeat: Infinity }}
        />
        <motion.circle cx="200" cy="430" r="7" stroke="#E6C77A" strokeWidth="0.6" fill="none"
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 5, delay: 2.5, repeat: Infinity }}
        />
        <motion.circle cx="370" cy="460" r="2.5" fill="#48C7D9"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 3.5, delay: 0.8, repeat: Infinity }}
        />

        {/* Corner brackets top-right */}
        <path d="M530 120 L530 80 L570 80" stroke="#E6C77A" strokeWidth="1" fill="none" />
        <path d="M530 580 L530 620 L570 620" stroke="#E6C77A" strokeWidth="1" fill="none" />
        <path d="M30 120 L30 80 L70 80" stroke="#E6C77A" strokeWidth="1" fill="none" />
        <path d="M30 580 L30 620 L70 620" stroke="#E6C77A" strokeWidth="1" fill="none" />

        {/* Data readout lines */}
        <line x1="440" y1="200" x2="500" y2="180" stroke="#48C7D9" strokeWidth="0.5" />
        <text x="505" y="177" fill="#48C7D9" fontSize="9" fontFamily="monospace">TGT-01</text>
        <line x1="215" y1="435" x2="155" y2="450" stroke="#E6C77A" strokeWidth="0.5" />
        <text x="90" y="453" fill="#E6C77A" fontSize="9" fontFamily="monospace">WATCH-02</text>

        <defs>
          <radialGradient id="sweep" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
            gradientTransform="translate(300 350) rotate(90) scale(260)">
            <stop offset="0%" stopColor="#E6C77A" stopOpacity="0" />
            <stop offset="70%" stopColor="#E6C77A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#E6C77A" stopOpacity="0.18" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section
      className="relative flex items-center defense-grid overflow-hidden"
      style={{ backgroundColor: "#120A04", minHeight: "92vh" }}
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
            "radial-gradient(ellipse at right, rgba(72,199,217,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Tactical visualization — desktop only */}
      <div className="hidden lg:block">
        <TacticalViz />
      </div>

      <div className="container relative z-10 pt-28 pb-24">
        <div className="max-w-full lg:max-w-[52%]">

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
