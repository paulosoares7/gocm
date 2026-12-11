import styled, { css } from "styled-components";
import type { DrawerMode } from "../../../hooks/useMediaQuery";
import { TOUCH_TARGET } from "../../../styles/breakpoints";
import { buttonPrimary, focusRing, interactive } from "../../../styles/mixins";
import { cssVar, radii } from "../../../styles/theme";

const DRAWER_WIDTH: Record<DrawerMode, string> = {
  docked: "360px",
  overlay: "min(320px, 100vw)",
  sheet: "100%",
};

interface PanelProps {
  $mode: DrawerMode;
  $open: boolean;
  $sheetHeight: number; // % da viewport
  $offset: number; // px do arraste (negativo = para cima)
  $dragging: boolean;
}

// Fundo dos modos sobrepostos (tablet e mobile).
export const Backdrop = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 39;
  background: ${cssVar.overlay};
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transition: ${cssVar.transition};
`;

const modeStyles = {
  // Desktop: coluna do grid que empurra a area do grafico.
  docked: css<PanelProps>`
    grid-area: drawer;
    position: relative;
    height: 100%;
    min-height: 0;
    width: ${({ $open }) => ($open ? DRAWER_WIDTH.docked : "0px")};
    border-left: 1px solid ${({ $open }) => ($open ? cssVar.border : "transparent")};
    transform: translateX(${({ $open }) => ($open ? "0" : "16px")});
  `,
  // Tablet: sobreposto a direita.
  overlay: css<PanelProps>`
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 40;
    width: ${DRAWER_WIDTH.overlay};
    border-left: 1px solid ${cssVar.border};
    box-shadow: -16px 0 32px -16px rgba(0, 0, 0, 0.45);
    transform: translateX(${({ $open }) => ($open ? "0" : "100%")});
  `,
  // Mobile: bottom sheet com alturas 40% / 90%.
  sheet: css<PanelProps>`
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 40;
    height: calc(${({ $sheetHeight }) => $sheetHeight}vh - ${({ $offset }) => $offset}px);
    height: calc(${({ $sheetHeight }) => $sheetHeight}dvh - ${({ $offset }) => $offset}px);
    max-height: 95dvh;
    border-top: 1px solid ${cssVar.border};
    border-radius: ${radii.lg} ${radii.lg} 0 0;
    box-shadow: 0 -16px 32px -16px rgba(0, 0, 0, 0.45);
    padding-bottom: env(safe-area-inset-bottom);
    transform: translateY(${({ $open }) => ($open ? "0" : "100%")});
  `,
};

export const Panel = styled.aside<PanelProps>`
  overflow: hidden;
  background: ${cssVar.surfaceTranslucent};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: ${cssVar.textPrimary};
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transition: ${({ $dragging }) => ($dragging ? "none" : cssVar.transition)};

  ${({ $mode }) => modeStyles[$mode]}
`;

// Largura fixa no modo docked: o conteudo nao se deforma enquanto a coluna anima.
export const Inner = styled.div<{ $mode: DrawerMode }>`
  width: ${({ $mode }) => DRAWER_WIDTH[$mode]};
  height: 100%;
  display: flex;
  flex-direction: column;
`;

export const Handle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 1.5rem;
  cursor: grab;
  touch-action: none;

  span {
    width: 2.5rem;
    height: 0.3125rem;
    border-radius: ${radii.full};
    background: ${cssVar.border};
    transition: ${cssVar.transition};
  }
  &:hover span {
    background: ${cssVar.textSecondary};
  }
`;

export const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0 0.5rem 0 0.75rem;
  border-bottom: 1px solid ${cssVar.border};

  [role="tablist"] {
    display: flex;
    gap: 0.25rem;
  }
`;

export const TabButton = styled.button.attrs({ type: "button" })`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: ${TOUCH_TARGET};
  padding: 0 0.75rem;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: ${cssVar.textSecondary};
  font-size: 0.875rem;
  font-weight: 500;
  ${interactive}
  ${focusRing}

  &:hover {
    color: ${cssVar.textPrimary};
  }
  &[aria-selected="true"] {
    color: ${cssVar.primary};
    border-bottom-color: ${cssVar.primary};
  }

  .count {
    min-width: 1.25rem;
    padding: 0 0.375rem;
    border-radius: ${radii.full};
    background: ${cssVar.border};
    color: ${cssVar.textPrimary};
    font-size: 0.75rem;
    line-height: 1.25rem;
    text-align: center;
  }
`;

export const Body = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0.75rem;
`;

export const Footer = styled.div`
  padding: 0.75rem;
  border-top: 1px solid ${cssVar.border};

  button {
    ${buttonPrimary}
    width: 100%;
    min-height: ${TOUCH_TARGET};
    font-size: 0.9375rem;
  }
`;
