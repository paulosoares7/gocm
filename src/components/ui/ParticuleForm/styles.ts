import styled, { css } from "styled-components";
import { below, TOUCH_TARGET } from "../../../styles/breakpoints";
import {
  buttonPrimary,
  buttonSecondary,
  inputField,
} from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";

export const Container = styled.form<{ $compact: boolean }>`
  h2 {
    color: ${cssVar.textPrimary};
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
  }

  .fields {
    display: grid;
    gap: 0.5rem;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;

    span {
      font-size: 0.75rem;
      color: ${cssVar.textSecondary};
    }
  }

  input {
    ${inputField}
    width: 100%;
    min-height: 3rem;
    padding: 0 1.5rem;
  }

  .buttonBox {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-top: 1rem;

    button {
      flex: 1;
      min-height: 3.125rem;
      font-size: 1rem;
    }
    button[type="submit"] {
      ${buttonPrimary}
    }
    button[type="button"] {
      ${buttonSecondary}
    }
    h5 {
      font-size: 1rem;
      font-weight: 600;
    }
  }

  ${({ $compact }) =>
    $compact &&
    css`
      .fields {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .full {
        grid-column: 1 / -1;
      }
      input {
        min-height: ${TOUCH_TARGET};
        padding: 0 0.75rem;
        font-size: 0.875rem;
      }
      .buttonBox {
        margin-top: 0.75rem;
        gap: 0.5rem;

        button {
          min-height: ${TOUCH_TARGET};
        }
        h5 {
          font-size: 0.875rem;
        }
      }
    `}

  ${({ $compact }) =>
    !$compact &&
    below.sm`
      text-align: center;

      .buttonBox {
        flex-direction: column;
        gap: 0.5rem;

        button {
          width: 100%;
        }
      }
    `}
`;
