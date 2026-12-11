import styled from "styled-components";
import { below } from "../../../styles/breakpoints";
import { chartPanel } from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";

// Largura definida pela grade (ChartGrid); altura pela proporcao.
export const Content = styled.div`
  ${chartPanel}
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
  min-width: 0;
  aspect-ratio: 16 / 10;
  padding: 0.75rem;
  transition: ${cssVar.transition};

  &:hover {
    border-color: rgba(56, 189, 248, 0.35);
  }

  /* Area medida pelo Chart.js (responsive + maintainAspectRatio: false) */
  .chartBody {
    position: relative;
    flex: 1;
    min-height: 0;
  }

  ${below.sm`
    aspect-ratio: 4 / 3;
    padding: 0.5rem;
  `}
`;
