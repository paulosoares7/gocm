import styled from "styled-components";
import { enterAnimation } from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";

export const Container = styled.div`
  padding: 0.5rem;
  height: 24.5rem;
  overflow-y: auto;

  @media (max-width: 768px) {
    height: 37rem;
  }
  @media (max-width: 375px) {
    display: grid;
    gap: 0.5rem;
    grid-template-rows: repeat(5, 1fr);
    grid-template-columns: repeat(1, 1fr);
  }
`;

export const List = styled.div<{ isBackground: string }>`
  ${enterAnimation}
  position: relative;
  background: ${cssVar.background};
  border: 1px solid ${cssVar.border};
  border-radius: 0.75rem;
  margin: 0.75rem auto;
  padding: 0 0.75rem;
  height: 6.5rem;
  transition: ${cssVar.transition};

  &:hover {
    transform: translateY(-1px);
    border-color: rgba(56, 189, 248, 0.4);
    box-shadow: 0 6px 16px -8px rgba(56, 189, 248, 0.3);
  }

  table {
    color: ${cssVar.textSecondary};
    width: 100%;
    height: 100%;
    padding: 0;
    text-align: center;
    font-size: 0.875rem;
  }
  th {
    padding: 0 0.5rem;
    color: ${cssVar.textPrimary};

    & + th {
      width: 4rem;
      padding: 0;
    }
    .buttonContainer {
      display: flex;
      align-items: center;
      justify-content: right;
      gap: 0.25rem;

      button {
        width: 1.75rem;
        height: 1.75rem;
        padding: 0;
        z-index: 10;

        svg {
          width: 1.125rem;
          height: 1.125rem;
        }
      }
    }
  }
  tr {
    font-weight: 400;
    text-align: left;
  }

  /* Marcador de cor da particula */
  h3::after {
    content: "";
    height: 1px;
    width: 1px;
    border-radius: 50%;
    position: absolute;
    padding: 0.75rem;
    top: 6px;
    left: 7px;
    background: ${({ isBackground }) => isBackground};
    box-shadow: 0 0 0 2px ${cssVar.surface};
  }

  @media (max-width: 375px) {
    width: 17rem;
    height: 9rem;

    th + th {
      width: 5.5rem;
      padding: 0;
    }
  }
`;
