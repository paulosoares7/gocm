import styled from "styled-components";
import {
  buttonPrimary,
  buttonSecondary,
  inputField,
} from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";

export const Container = styled.form`
  h2 {
    color: ${cssVar.textPrimary};
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
  }

  input {
    ${inputField}
    width: 100%;
    height: 3rem;
    padding: 0 1.5rem;

    & + input {
      margin-top: 0.5rem;
    }
  }

  .buttonBox {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-top: 1rem;

    button {
      flex: 1;
      height: 3.125rem;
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

  @media (max-width: 375px) {
    .buttonBox {
      flex-direction: column;
      gap: 0.5rem;
      margin-top: 0.5rem;

      button {
        width: 100%;
        height: 3.5rem;
      }
    }
  }
`;
