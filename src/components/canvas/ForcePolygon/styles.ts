import styled from "styled-components";
import { media } from "../../../styles/breakpoints";
import { panelEnter } from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";

// Mini-painel sobreposto ao grafico do CM (nao captura eventos do grafico).
export const Panel = styled.figure`
  ${panelEnter}
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: clamp(8.5rem, 30%, 13rem);
  padding: 0.5rem;
  pointer-events: none;
  z-index: 2;

  svg {
    display: block;
    width: 100%;
    aspect-ratio: 1;
    overflow: visible;
  }

  figcaption {
    margin-top: 0.25rem;
    font-size: 0.6875rem;
    line-height: 1.35;
    color: ${cssVar.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  strong {
    color: ${cssVar.force};
    font-weight: 600;
  }

  ${media.md`
    top: 0.75rem;
    right: 0.75rem;
  `}
`;
