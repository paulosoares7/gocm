// Tokens visuais dos graficos (Chart.js desenha no canvas, entao usa hex/rgba).
// As cores dependem do tema ativo: recebem a paleta vinda de useTheme().
import { ThemePalette } from "./theme";

// Converte "#RRGGBB" em rgba com opacidade (para preenchimentos e grades).
// Cores fora do formato "#RRGGBB" sao devolvidas sem alteracao.
export function withAlpha(hex: string, alpha: number): string {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return hex;
  const value = parseInt(hex.slice(1), 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Eixos, grades e textos: contraste nitido sobre o fundo dos graficos.
export function chartColors(p: ThemePalette) {
  return {
    tick: p.textSecondary,
    tickMark: p.chartBorder,
    axisLine: withAlpha(p.textSecondary, 0.55),
    grid: withAlpha(p.textSecondary, 0.16),
    axisTitle: p.primary,
    legendLabel: p.textSecondary,
    tooltipBg: withAlpha(p.surface, 0.95),
    tooltipBorder: p.chartBorder,
    tooltipTitle: p.textPrimary,
    tooltipBody: p.textSecondary,
  };
}

// Grandezas fisicas -> cor semantica (CLAUDE.md).
export function physicsColors(p: ThemePalette) {
  return {
    energy: p.primary,
    position: p.trajectory,
    velocity: p.velocity,
    acceleration: p.acceleration,
    force: p.force, // Centro de massa (resultante)
    trajectory: p.trajectory,
  };
}

// Transicoes suaves no canvas sem comprometer 60 FPS.
export const CHART_ANIMATION = {
  duration: 200,
  easing: "easeOutQuad",
} as const;

export const PARTICLE_RADIUS = 12;
export const CM_RADIUS = 10;

// Cores das particulas: tons medios e saturados, legiveis nos dois temas
// e distintos das cores semanticas reservadas aos vetores.
export const PARTICLE_PALETTE = [
  "#0EA5E9",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
  "#F97316",
  "#3B82F6",
  "#A855F7",
  "#06B6D4",
] as const;

export function pickParticleColor(): string {
  return PARTICLE_PALETTE[Math.floor(Math.random() * PARTICLE_PALETTE.length)];
}
