// Mixins reutilizaveis (styled-components) para paineis, botoes, sliders e entrada.
import { css, keyframes } from "styled-components";
import { cssVar, motion, radii } from "./theme";
import { TOUCH_TARGET } from "./breakpoints";

/* ---------- Animacoes ---------- */

// Fade-in com leve deslocamento vertical (paineis e modais).
export const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const enterAnimation = css`
  animation: ${fadeInUp} ${motion.enterDuration} ${motion.easing} both;
`;

/* ---------- Interacao ---------- */

// transition-all duration-200 ease-out + active:scale-[0.98]
export const interactive = css`
  transition: ${motion.transition};

  &:active:not(:disabled) {
    transform: scale(0.98);
  }
`;

export const focusRing = css`
  &:focus-visible {
    outline: 2px solid ${cssVar.primary};
    outline-offset: 2px;
  }
`;

// Hover com leve elevacao e brilho na borda.
export const hoverLift = css`
  &:hover:not(:disabled) {
    transform: translateY(-1px);
    border-color: ${cssVar.primary};
    box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.25),
      0 6px 16px -6px rgba(56, 189, 248, 0.35);
  }
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
`;

/* ---------- Superficies ---------- */

export const panel = css`
  background: ${cssVar.surfaceTranslucent};
  border: 1px solid ${cssVar.border};
  border-radius: ${radii.lg};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: ${cssVar.textPrimary};
`;

export const panelEnter = css`
  ${panel}
  ${enterAnimation}
`;

// Painel dos graficos: fundo mais claro que os demais para destacar os dados.
export const chartPanel = css`
  ${panelEnter}
  background: ${cssVar.chartSurface};
  border-color: ${cssVar.chartBorder};
`;

/* ---------- Botoes ---------- */

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-radius: ${radii.sm};
  border: 1px solid transparent;
  font-weight: 600;
  cursor: pointer;
  ${interactive}
  ${focusRing}
`;

export const buttonPrimary = css`
  ${buttonBase}
  background: ${cssVar.primary};
  color: ${cssVar.background};

  &:hover:not(:disabled) {
    background: ${cssVar.primaryHover};
    color: ${cssVar.textPrimary};
    transform: translateY(-1px);
    box-shadow: 0 6px 16px -6px rgba(56, 189, 248, 0.45);
  }
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
`;

export const buttonSecondary = css`
  ${buttonBase}
  background: transparent;
  color: ${cssVar.textPrimary};
  border-color: ${cssVar.border};
  ${hoverLift}
`;

export const buttonDanger = css`
  ${buttonBase}
  background: transparent;
  color: ${cssVar.force};
  border-color: rgba(244, 63, 94, 0.4);

  &:hover:not(:disabled) {
    background: ${cssVar.force};
    color: ${cssVar.textPrimary};
    transform: translateY(-1px);
    box-shadow: 0 6px 16px -6px rgba(244, 63, 94, 0.45);
  }
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
`;

/* ---------- Campos ---------- */

export const inputField = css`
  background: ${cssVar.background};
  color: ${cssVar.textPrimary};
  border: 1px solid ${cssVar.border};
  border-radius: ${radii.sm};
  outline: none;
  transition: ${motion.transition};

  &::placeholder {
    color: ${cssVar.textSecondary};
  }
  &:hover {
    border-color: rgba(56, 189, 248, 0.5);
  }
  &:focus {
    border-color: ${cssVar.primary};
    box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.2);
  }
`;

// Slider com area de toque de 44px; trilho fino desenhado nos pseudo-elementos.
export const rangeSlider = css`
  -webkit-appearance: none;
  appearance: none;
  height: ${TOUCH_TARGET};
  background: transparent;
  outline: none;
  cursor: pointer;
  touch-action: pan-y;

  &::-webkit-slider-runnable-track {
    height: 0.3125rem;
    border-radius: ${radii.full};
    background: ${cssVar.border};
  }
  &::-moz-range-track {
    height: 0.3125rem;
    border-radius: ${radii.full};
    background: ${cssVar.border};
  }
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 1.375rem;
    height: 1.375rem;
    margin-top: -0.53125rem; /* centraliza no trilho de 0.3125rem */
    border-radius: 50%;
    background: ${cssVar.primary};
    border: 2px solid ${cssVar.surface};
    transition: ${motion.transition};
  }
  &::-moz-range-thumb {
    width: 1.375rem;
    height: 1.375rem;
    border-radius: 50%;
    background: ${cssVar.primary};
    border: 2px solid ${cssVar.surface};
    transition: ${motion.transition};
  }
  &:hover::-webkit-slider-thumb {
    transform: translateY(-1px);
    box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.25);
  }
  &:hover::-moz-range-thumb {
    box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.25);
  }
  &:active::-webkit-slider-thumb {
    background: ${cssVar.primaryHover};
    transform: scale(0.98);
  }
  &:active::-moz-range-thumb {
    background: ${cssVar.primaryHover};
    transform: scale(0.98);
  }
  ${focusRing}
`;
