type Props = {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export default function SectionHeader({ label, title, subtitle, align = "left" }: Props) {
  const isCenter = align === "center";
  return (
    <div className={`flex flex-col gap-4 ${isCenter ? "items-center text-center" : ""}`}>
      {label && (
        <div className={`flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}>
          <div className="w-6 h-px" style={{ backgroundColor: "#E6C77A" }} />
          <span
            className="text-[10px] tracking-[0.3em] uppercase"
            style={{ color: "#E6C77A", fontFamily: "var(--font-unbounded)" }}
          >
            {label}
          </span>
        </div>
      )}
      <h2
        className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight"
        style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-sm leading-relaxed max-w-xl"
          style={{ color: "rgba(240, 232, 220, 0.55)", fontFamily: "var(--font-commissioner)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
