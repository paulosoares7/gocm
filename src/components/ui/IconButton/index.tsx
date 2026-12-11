import styled, { css } from "styled-components";
import { focusRing, interactive } from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";
import { TOUCH_TARGET } from "../../../styles/breakpoints";

type IconButtonVariant = "ghost" | "outlined" | "danger";

// Botao de icone (fechar, menu, acoes), com area minima de toque de 44x44px. Cores vindas dos tokens em src/styles/theme.ts.
export const IconButton = styled.button.attrs({ type: "button" })<{
  variant?: IconButtonVariant;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: ${TOUCH_TARGET}; /* alvo de toque minimo */
  min-height: ${TOUCH_TARGET};
  background: transparent;
  padding: 0.25rem;
  border-radius: 0.5rem;
  border: 1px solid transparent;
  color: ${cssVar.textSecondary};
  ${interactive}
  ${focusRing}

  /* Tamanho dos icones definido no modulo Icon (size 20, strokeWidth 1.75). */
  svg {
    flex-shrink: 0;
  }

  &:hover:not(:disabled) {
    transform: translateY(-1px);
  }
  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  ${({ variant = "ghost" }) => {
    switch (variant) {
      case "outlined":
        return css`
          border-color: ${cssVar.border};
          background: ${cssVar.surface};
          &:hover:not(:disabled) {
            color: ${cssVar.primary};
            border-color: ${cssVar.primary};
            box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.25),
              0 6px 16px -6px rgba(56, 189, 248, 0.35);
          }
        `;
      case "danger":
        return css`
          &:hover:not(:disabled) {
            color: ${cssVar.force};
            background: rgba(244, 63, 94, 0.12);
          }
        `;
      default:
        return css`
          &:hover:not(:disabled) {
            color: ${cssVar.primary};
            background: rgba(56, 189, 248, 0.1);
          }
        `;
    }
  }}
`;
