// Akyl Industries design tokens — sourced from akylsolutions.kz

export const colors = {
  deep:        "#080503",
  bg:          "#120A04",
  bgSoft:      "#1C0F07",
  panel:       "#2D1A0A",
  paperStrong: "#3D2410",

  ink:   "#F0E8DC",
  muted: "rgba(240, 232, 220, 0.55)",

  signal:       "#E6C77A",
  signalStrong: "#FFD700",
  logoYellow:   "#FFD214",

  tech:       "#48C7D9",
  techStrong: "#7EE7F2",

  line:     "rgba(230, 199, 122, 0.18)",
  lineSoft: "rgba(230, 199, 122, 0.10)",
  techLine: "rgba(72, 199, 217, 0.24)",

  signalGlow: "rgba(230, 199, 122, 0.35)",
  techGlow:   "rgba(72, 199, 217, 0.22)",

  danger:    "#F87171",
  logoBlack: "#050505",
} as const;

export const fonts = {
  display: "var(--font-unbounded), 'Unbounded', sans-serif",
  body:    "var(--font-commissioner), 'Commissioner', sans-serif",
} as const;

export const radius = {
  ui: "8px",
  lg: "12px",
  xl: "16px",
} as const;

export const ease = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";
export const contentWidth = "1360px";
