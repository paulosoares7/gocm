import styled from "styled-components";
import { focusRing, interactive } from "../../../styles/mixins";
import { cssVar, radii } from "../../../styles/theme";
import { TOUCH_TARGET } from "../../../styles/breakpoints";

export const Group = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.375rem;
`;

export const Chip = styled.button.attrs({ type: "button" })<{
  $active: boolean;
  $color: string;
  $opacity?: number;
}>`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: ${TOUCH_TARGET};
  padding: 0.25rem 0.75rem;
  border-radius: ${radii.full};
  border: 1px solid ${({ $active, $color }) => ($active ? $color : cssVar.border)};
  background: ${({ $active }) => ($active ? cssVar.surface : "transparent")};
  color: ${({ $active }) => ($active ? cssVar.textPrimary : cssVar.textSecondary)};
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  ${interactive}
  ${focusRing}

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    border-color: ${({ $color }) => $color};
    color: ${cssVar.textPrimary};
  }
  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  /* Ponto com a cor semantica da grandeza */
  &::before {
    content: "";
    width: 0.625rem;
    height: 0.625rem;
    border-radius: 50%;
    background: ${({ $color }) => $color};
    opacity: ${({ $active, $opacity = 1 }) => ($active ? $opacity : 0.35)};
    transition: ${cssVar.transition};
  }
`;
