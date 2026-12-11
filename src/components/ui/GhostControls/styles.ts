import styled from "styled-components";
import { cssVar } from "../../../styles/theme";
import { enterAnimation } from "../../../styles/mixins";

export const Group = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;

  button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

// Amostra da linha tracejada da referencia (#818CF8).
export const Legend = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.8125rem;
  color: ${cssVar.textSecondary};
  ${enterAnimation}

  &::before {
    content: "";
    width: 1.5rem;
    border-top: 2px dashed ${cssVar.trajectory};
  }
`;
