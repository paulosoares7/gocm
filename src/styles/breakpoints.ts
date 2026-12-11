// Pontos de quebra unicos da aplicacao (mobile-first).
// Uso: ${media.md`...`} aplica a partir de 768px; ${below.md`...`} abaixo de 768px.
import { css, CSSObject, FlattenSimpleInterpolation, SimpleInterpolation } from "styled-components";

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

export type Breakpoint = keyof typeof breakpoints;

// Consultas em texto (CSS e window.matchMedia).
export const mediaQuery = {
  up: (bp: Breakpoint) => `(min-width: ${breakpoints[bp]}px)`,
  down: (bp: Breakpoint) => `(max-width: ${breakpoints[bp] - 0.02}px)`,
};

type MediaHelper = (
  first: TemplateStringsArray | CSSObject,
  ...interpolations: SimpleInterpolation[]
) => FlattenSimpleInterpolation;

function buildHelpers(direction: "up" | "down") {
  return (Object.keys(breakpoints) as Breakpoint[]).reduce((acc, bp) => {
    acc[bp] = (first, ...interpolations) => css`
      @media ${mediaQuery[direction](bp)} {
        ${css(first, ...interpolations)}
      }
    `;
    return acc;
  }, {} as Record<Breakpoint, MediaHelper>);
}

export const media = buildHelpers("up");
export const below = buildHelpers("down");

// Area minima de toque recomendada (WCAG 2.5.5 / Apple HIG).
export const TOUCH_TARGET = "44px";
