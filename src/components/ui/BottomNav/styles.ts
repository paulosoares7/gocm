import styled from "styled-components";
import { media, TOUCH_TARGET } from "../../../styles/breakpoints";
import { focusRing } from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";

export const Bar = styled.nav`
  grid-area: nav;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  padding: 0.25rem 0.25rem calc(0.25rem + env(safe-area-inset-bottom));
  background: ${cssVar.surfaceTranslucent};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-top: 1px solid ${cssVar.border};
  z-index: 20;

  a {
    min-width: ${TOUCH_TARGET};
    min-height: ${TOUCH_TARGET};
    padding: 0.25rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.125rem;
    border-radius: 0.5rem;
    color: ${cssVar.textSecondary};
    font-size: 0.6875rem;
    text-decoration: none;
    -webkit-tap-highlight-color: transparent;
    transition: ${cssVar.transition};
    ${focusRing}

    &:hover {
      color: ${cssVar.textPrimary};
    }
    &:active {
      transform: scale(0.98);
    }
    &.active {
      color: ${cssVar.primary};
      background: rgba(56, 189, 248, 0.1);
    }
  }

  ${media.md`
    display: none;
  `}
`;
