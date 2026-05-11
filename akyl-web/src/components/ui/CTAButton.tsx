"use client";

import { type AnchorHTMLAttributes } from "react";
import { Link } from "@/i18n/navigation";

type Variant = "primary" | "secondary" | "ghost";

type Props = {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

const base: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "10px 24px",
  fontSize: "11px",
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  fontFamily: "var(--font-unbounded)",
  fontWeight: 600,
  borderRadius: "4px",
  transition: "all 0.2s ease",
  textDecoration: "none",
};

const variants: Record<Variant, React.CSSProperties> = {
  primary:   { backgroundColor: "#E6C77A", color: "#080503", border: "1px solid #E6C77A" },
  secondary: { backgroundColor: "transparent", color: "#F0E8DC", border: "1px solid rgba(230,199,122,0.35)" },
  ghost:     { backgroundColor: "transparent", color: "rgba(240,232,220,0.6)", border: "1px solid rgba(230,199,122,0.12)" },
};

export default function CTAButton({ href, variant = "primary", children, className, ...rest }: Props) {
  return (
    <Link href={href} style={{ ...base, ...variants[variant] }} className={className} {...rest}>
      {children}
    </Link>
  );
}
