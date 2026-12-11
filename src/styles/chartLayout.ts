// Moldura visual compartilhada pelas telas de grafico.
import styled from "styled-components";
import { cssVar } from "./theme";
import { chartPanel } from "./mixins";
import { media } from "./breakpoints";

export const ChartContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  margin: 0 auto;

  h1 {
    font-size: 1.375rem;
    font-weight: 600;
    text-align: center;
    color: ${cssVar.textPrimary};
  }

  ${media.md`
    padding: 0.25rem;

    h1 {
      font-size: 1.875rem;
      text-align: left;
      margin-left: 2.5rem;
    }
  `}
`;

// Titulo do painel com acoes opcionais a direita.
export const ChartHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem 1rem;
  margin-bottom: 0.5rem;

  ${media.md`
    justify-content: space-between;
    padding-right: 1rem;
  `}
`;

// Container medido (ResizeObserver) que o canvas do Chart.js preenche.
export const ChartFrame = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
`;

// Grade fluida de cartoes de grafico (Progresso, Energia).
export const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
  align-content: start;
  gap: 0.75rem;

  h3 {
    font-size: 0.75rem;
    font-weight: 400;
    margin-left: 0.5rem;
    color: ${cssVar.textSecondary};
  }
  .hint {
    grid-column: 1 / -1;
    font-size: 0.75rem;
    color: ${cssVar.textSecondary};
    margin-left: 0.5rem;
  }
`;

// Area rolavel abaixo do titulo.
export const ChartContent = styled.div`
  flex: 1;
  min-height: 0;
  width: 100%;
  padding: 0.75rem 0;
  margin: 0 auto;
  border-top: 1px solid ${cssVar.border};
  overflow-y: auto;
  overscroll-behavior: contain;

  ${media.md`
    padding: 1.25rem 0;
  `}
`;

export const ResponsiveContent = styled.div`
  ${chartPanel}
  height: 100%;
  padding: 0.5rem;
  margin: 0 auto;

  ${media.md`
    padding: 0.75rem;
  `}
`;
