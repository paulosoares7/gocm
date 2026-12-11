import styled from "styled-components";
import { TOUCH_TARGET } from "../../../styles/breakpoints";
import { buttonPrimary, inputField, rangeSlider } from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";

export const Section = styled.section`
  padding: 0.5rem 0 1rem;

  & + & {
    border-top: 1px solid ${cssVar.border};
    padding-top: 1rem;
  }

  h3 {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 0.5rem;
    font-size: 0.9375rem;
    font-weight: 600;
  }

  output {
    color: ${cssVar.primary};
    font-variant-numeric: tabular-nums;
    font-weight: 500;
  }

  input[type="range"] {
    ${rangeSlider}
    width: 100%;
  }
`;

export const TimeForm = styled.form`
  display: flex;
  gap: 0.5rem;

  input {
    ${inputField}
    flex: 1;
    min-width: 0;
    min-height: ${TOUCH_TARGET};
    padding: 0 0.75rem;
  }

  button {
    ${buttonPrimary}
    flex-shrink: 0;
    width: ${TOUCH_TARGET};
    height: ${TOUCH_TARGET};
    border-radius: 50%;
  }
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr));
  gap: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: ${cssVar.textSecondary};
  font-variant-numeric: tabular-nums;

  i {
    transition: ${cssVar.transition};
  }
  i:hover {
    color: ${cssVar.textPrimary};
  }
`;
