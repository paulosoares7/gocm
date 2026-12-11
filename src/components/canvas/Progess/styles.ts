import styled from "styled-components";

export const Container = styled.div`
  height: 100%;

  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;

  h3 {
    font-size: 0.75rem;
    font-weight: 400;
    margin-left: 1rem;
    color: var(--color-text-secondary);
  }
  @media (max-width: 860px) {
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 0.25rem;
  }
`;
