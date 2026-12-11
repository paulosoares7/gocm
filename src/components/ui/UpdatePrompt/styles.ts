import styled from "styled-components";
import { buttonPrimary, buttonSecondary, panelEnter } from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";
import { TOUCH_TARGET } from "../../../styles/breakpoints";

// Toast fixo acima da navegacao inferior, respeitando a area segura do iPhone.
export const Toast = styled.div`
  ${panelEnter}
  position: fixed;
  z-index: 70;
  right: 1rem;
  bottom: calc(1rem + env(safe-area-inset-bottom, 0px) + ${TOUCH_TARGET});
  max-width: min(24rem, calc(100vw - 2rem));
  padding: 0.875rem 1rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 12px 32px -12px rgba(0, 0, 0, 0.6);

  p {
    flex: 1 1 12rem;
    margin: 0;
    font-size: 0.875rem;
    color: ${cssVar.textPrimary};
  }

  .actions {
    display: flex;
    gap: 0.5rem;
  }
`;

export const PrimaryButton = styled.button.attrs({ type: "button" })`
  ${buttonPrimary}
  min-height: ${TOUCH_TARGET};
  padding: 0 1rem;
`;

export const SecondaryButton = styled.button.attrs({ type: "button" })`
  ${buttonSecondary}
  min-height: ${TOUCH_TARGET};
  padding: 0 1rem;
`;
