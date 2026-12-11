// Tokens de design - Paleta "Scientific Slate" (fonte unica de cores e movimento).
// Em CSS/styled-components prefira as variaveis CSS (cssVar); use as paletas
// apenas onde CSS nao chega (ex.: Chart.js, que desenha no canvas, via useTheme).

export type ThemeMode = "light" | "dark" | "system";
export type ResolvedTheme = Exclude<ThemeMode, "system">;

export interface ThemePalette {
  background: string;
  surface: string;
  surfaceTranslucent: string;
  border: string;
  chartSurface: string; // fundo atras dos graficos
  chartBorder: string;
  overlay: string; // fundo dos modais
  markerOutline: string; // contorno das particulas no grafico
  textPrimary: string;
  textSecondary: string;
  primary: string;
  primaryHover: string;
  // Semanticas (vetores e graficos fisicos)
  velocity: string; // Velocidade / Positivo
  acceleration: string; // Aceleracao / Alerta
  force: string; // Forca / Resultante
  trajectory: string; // Trajetoria / Referencia
}

// Escuro: paleta original do CLAUDE.md.
const dark: ThemePalette = {
  background: "#0B1120",
  surface: "#111827",
  surfaceTranslucent: "rgba(17, 24, 39, 0.85)",
  border: "#1E293B",
  chartSurface: "#1E293B",
  chartBorder: "#334155",
  overlay: "rgba(11, 17, 32, 0.6)",
  markerOutline: "#0B1120",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  primary: "#38BDF8",
  primaryHover: "#0284C7",
  velocity: "#10B981",
  acceleration: "#F59E0B",
  force: "#F43F5E",
  trajectory: "#818CF8",
};

// Claro: mesmas matizes, um tom mais escuro para manter contraste no fundo claro.
const light: ThemePalette = {
  background: "#F1F5F9",
  surface: "#FFFFFF",
  surfaceTranslucent: "rgba(255, 255, 255, 0.85)",
  border: "#E2E8F0",
  chartSurface: "#FFFFFF",
  chartBorder: "#CBD5E1",
  overlay: "rgba(15, 23, 42, 0.35)",
  markerOutline: "#FFFFFF",
  textPrimary: "#0F172A",
  textSecondary: "#475569",
  primary: "#0284C7",
  primaryHover: "#0369A1",
  velocity: "#059669",
  acceleration: "#D97706",
  force: "#E11D48",
  trajectory: "#6366F1",
};

export const palettes: Record<ResolvedTheme, ThemePalette> = { light, dark };

// Equivalente a `transition-all duration-200 ease-out`.
export const motion = {
  duration: "200ms",
  easing: "ease-out",
  transition: "all 200ms ease-out",
  enterDuration: "240ms",
} as const;

export const radii = {
  sm: "0.375rem",
  md: "0.75rem",
  lg: "1rem",
  full: "9999px",
} as const;

// Nomes das variaveis CSS declaradas em GlobalStyle.
export const cssVar = {
  background: "var(--color-background)",
  surface: "var(--color-surface)",
  surfaceTranslucent: "var(--color-surface-translucent)",
  border: "var(--color-border)",
  chartSurface: "var(--color-chart-surface)",
  chartBorder: "var(--color-chart-border)",
  overlay: "var(--color-overlay)",
  textPrimary: "var(--color-text-primary)",
  textSecondary: "var(--color-text-secondary)",
  primary: "var(--color-primary)",
  primaryHover: "var(--color-primary-hover)",
  velocity: "var(--color-velocity)",
  acceleration: "var(--color-acceleration)",
  force: "var(--color-force)",
  trajectory: "var(--color-trajectory)",
  transition: "var(--transition-base)",
} as const;

// Declaracoes das variaveis CSS de uma paleta.
export function paletteToCssVars(p: ThemePalette): string {
  return `
    --color-background: ${p.background};
    --color-surface: ${p.surface};
    --color-surface-translucent: ${p.surfaceTranslucent};
    --color-border: ${p.border};
    --color-chart-surface: ${p.chartSurface};
    --color-chart-border: ${p.chartBorder};
    --color-overlay: ${p.overlay};
    --color-text-primary: ${p.textPrimary};
    --color-text-secondary: ${p.textSecondary};
    --color-primary: ${p.primary};
    --color-primary-hover: ${p.primaryHover};
    --color-velocity: ${p.velocity};
    --color-acceleration: ${p.acceleration};
    --color-force: ${p.force};
    --color-trajectory: ${p.trajectory};
  `;
}
