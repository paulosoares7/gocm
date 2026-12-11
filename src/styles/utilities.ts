// Classes utilitarias globais (para uso via className, ex.: react-modal, JSX simples).
// Reaproveitam os mesmos mixins usados nos styled-components.
import { css } from "styled-components";
import {
  buttonDanger,
  buttonPrimary,
  buttonSecondary,
  enterAnimation,
  interactive,
  panel,
} from "./mixins";

export const utilityClasses = css`
  .panel {
    ${panel}
  }
  .animate-enter {
    ${enterAnimation}
  }
  .interactive {
    ${interactive}
  }

  .btn {
    padding: 0.625rem 1rem;
    font-size: 0.9375rem;
  }
  .btn--primary {
    ${buttonPrimary}
  }
  .btn--secondary {
    ${buttonSecondary}
  }
  .btn--danger {
    ${buttonDanger}
  }

  .text-secondary {
    color: var(--color-text-secondary);
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 1ms !important;
      transition-duration: 1ms !important;
    }
  }
`;
