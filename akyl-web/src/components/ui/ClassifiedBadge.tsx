type Variant = "classified" | "restricted" | "confidential" | "tech";

const styles: Record<Variant, { color: string; bg: string; border: string }> = {
  classified:  { color: "#F87171", bg: "rgba(248,113,113,0.08)", border: "rgba(248,113,113,0.25)" },
  restricted:  { color: "#E6C77A", bg: "rgba(230,199,122,0.08)", border: "rgba(230,199,122,0.25)" },
  confidential:{ color: "#F0E8DC", bg: "rgba(240,232,220,0.06)", border: "rgba(240,232,220,0.2)" },
  tech:        { color: "#48C7D9", bg: "rgba(72,199,217,0.08)",  border: "rgba(72,199,217,0.25)" },
};

type Props = { variant?: Variant; label?: string };

export default function ClassifiedBadge({ variant = "classified", label }: Props) {
  const s = styles[variant];
  const text = label ?? variant.toUpperCase();
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-[11px] tracking-[0.2em] uppercase font-semibold rounded"
      style={{
        color: s.color,
        backgroundColor: s.bg,
        border: `1px solid ${s.border}`,
        fontFamily: "var(--font-unbounded)",
      }}
    >
      {text}
    </span>
  );
}
