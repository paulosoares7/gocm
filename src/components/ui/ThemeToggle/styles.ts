import styled from "styled-components";
import { focusRing, interactive } from "../../../styles/mixins";
import { cssVar, radii } from "../../../styles/theme";

export const Toggle = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.125rem;
  padding: 0.1875rem;
  border: 1px solid ${cssVar.border};
  border-radius: ${radii.full};
  background: ${cssVar.background};
  transition: ${cssVar.transition};
`;

export const Option = styled.button.attrs({ type: "button" })<{
  $isActive: boolean;
}>`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.3125rem 0.625rem;
  border: 1px solid ${({ $isActive }) => ($isActive ? cssVar.border : "transparent")};
  border-radius: ${radii.full};
  font-size: 0.8125rem;
  font-weight: 500;
  background: ${({ $isActive }) => ($isActive ? cssVar.surface : "transparent")};
  color: ${({ $isActive }) => ($isActive ? cssVar.primary : cssVar.textSecondary)};
  box-shadow: ${({ $isActive }) =>
    $isActive ? "0 1px 3px rgba(15, 23, 42, 0.12)" : "none"};
  ${interactive}
  ${focusRing}

  svg {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
  }

  &:hover:not(:disabled) {
    color: ${({ $isActive }) => ($isActive ? cssVar.primary : cssVar.textPrimary)};
  }

  /* Telas estreitas: apenas os icones (rotulo continua em aria-label/title). */
  @media (max-width: 960px) {
    padding: 0.375rem;
    span {
      display: none;
    }
  }
`;
