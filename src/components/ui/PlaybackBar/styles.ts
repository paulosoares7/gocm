import styled from "styled-components";
import { media } from "../../../styles/breakpoints";
import { enterAnimation, rangeSlider } from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";

export const Bar = styled.section`
  grid-area: playback;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.75rem;
  padding: 0.25rem 0.75rem;
  background: ${cssVar.surfaceTranslucent};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${cssVar.border};
  z-index: 15;
  ${enterAnimation}

  .playToggle {
    color: ${cssVar.primary};
    border-color: ${cssVar.primary};
  }

  ${media.md`
    flex-wrap: nowrap;
    padding: 0.25rem 1rem;
  `}
`;

export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

export const Timeline = styled.label`
  flex: 1 1 12rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;

  input {
    ${rangeSlider}
    flex: 1;
    min-width: 0;
  }
`;

// Leitura numerica com largura fixa (evita "tremor" a 60 FPS).
export const Readout = styled.output`
  font-variant-numeric: tabular-nums;
  font-size: 0.8125rem;
  color: ${cssVar.textPrimary};
  white-space: nowrap;

  small {
    color: ${cssVar.textSecondary};
    font-size: inherit;
  }
`;

export const DtControl = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: ${cssVar.textSecondary};

  input {
    ${rangeSlider}
    width: 7rem;
  }

  ${media.md`
    padding-left: 0.75rem;
    border-left: 1px solid ${cssVar.border};
  `}
`;
