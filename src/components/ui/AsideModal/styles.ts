import styled from "styled-components";
import { IconButton } from "../IconButton";
import {
  buttonPrimary,
  inputField,
  rangeSlider,
} from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";

export const Content = styled.aside`
  width: 100%;
  height: 100%;
  max-height: 768px;
  background: ${cssVar.surfaceTranslucent};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-right: 1px solid ${cssVar.border};
  color: ${cssVar.textPrimary};

  h3 {
    color: ${cssVar.textPrimary};
    font-size: 1rem;
    font-weight: 600;
    margin: 0.35rem 1rem;
  }
  h4 {
    color: ${cssVar.textSecondary};
    font-size: 0.875rem;
    font-weight: 500;
    margin: 1rem 1rem 0;
  }

  .Parameters-CM {
    position: relative;
    border-bottom: 1px solid ${cssVar.border};
    margin: 0 auto;
    padding: 0.5rem;

    .range {
      position: relative;

      input[type="range"] {
        ${rangeSlider}
        display: block;
        width: 9rem;
        margin: 1rem;
      }
      h5 {
        color: ${cssVar.primary};
        font-variant-numeric: tabular-nums;
        position: absolute;
        top: 1.75rem;
        right: 1rem;
      }
    }
  }

  .informationCM {
    width: 100%;
    color: ${cssVar.textSecondary};
    margin: 0.5rem auto 0 0.5rem;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
    font-size: 0.8125rem;

    h5 {
      font-weight: 400;
      transition: ${cssVar.transition};
    }
    h5 + h5:hover {
      color: ${cssVar.textPrimary};
    }
  }

  .valueRange {
    position: relative;
    top: 0.125rem;
    left: -0.125rem;
  }

  @media (max-width: 768px) {
    max-height: 1024px;

    .valueRange {
      top: 0.25rem;
    }
  }
  @media (max-width: 375px) {
    text-align: center;

    .range {
      width: 13rem;
      height: 3.275rem;
      margin: 0 auto;
    }
    .informationCM {
      font-size: 14pt;
      height: 6rem;
      margin: 2rem auto 0 auto;
    }
  }
`;

export const CloseButton = styled(IconButton)`
  width: 2rem;
  height: 2rem;
  position: absolute;
  right: 0.25rem;
  top: 7px;
  z-index: 10;

  @media (max-width: 375px) {
    width: 2.5rem;
    height: 2.5rem;
  }
`;

export const InputsContainer = styled.form`
  margin: 1rem auto;
  display: flex;
  align-items: center;
  justify-content: space-between;

  input[type="submit"] {
    position: absolute;
    left: 0;
    transform: translateX(-1000%);
  }

  .inputContainer {
    ${inputField}
    display: flex;
    align-items: center;
    width: 15.625rem;
    padding: 0.375rem 0.75rem 0.375rem 0.375rem;
    border-radius: 9999px;

    &:focus-within {
      border-color: ${cssVar.primary};
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.2);
    }
  }

  input[type="number"] {
    width: 100%;
    height: 1.5rem;
    margin-left: 0.35rem;
    padding-left: 0.5rem;
    border: none;
    border-left: 1px solid ${cssVar.border};
    background: transparent;
    color: ${cssVar.textPrimary};
    outline: none;

    &::placeholder {
      color: ${cssVar.textSecondary};
    }
  }

  /* Rotulo com icone que dispara o submit (botao primario circular) */
  label {
    ${buttonPrimary}
    width: 2rem;
    height: 2rem;
    flex-shrink: 0;
    border-radius: 50%;

    svg {
      width: 1.25rem;
      height: 1.25rem;
    }
  }

  @media (max-width: 375px) {
    padding: 0 1rem;

    .inputContainer {
      width: 100%;
    }
  }
`;
