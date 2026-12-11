import styled from "styled-components";
import { enterAnimation } from "../../../styles/mixins";
import { cssVar, radii } from "../../../styles/theme";

export const List = styled.ul`
  list-style: none;
  display: grid;
  gap: 0.75rem;
`;

export const Empty = styled.p`
  padding: 1rem 0;
  text-align: center;
  font-size: 0.875rem;
  color: ${cssVar.textSecondary};
`;

export const Card = styled.li<{ $color: string }>`
  ${enterAnimation}
  background: ${cssVar.background};
  border: 1px solid ${cssVar.border};
  border-radius: ${radii.md};
  padding: 0.5rem 0.75rem 0.75rem;
  transition: ${cssVar.transition};

  &:hover {
    transform: translateY(-1px);
    border-color: rgba(56, 189, 248, 0.4);
    box-shadow: 0 6px 16px -8px rgba(56, 189, 248, 0.3);
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 0.25rem;
  }

  h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
    font-size: 0.9375rem;
    font-weight: 600;

    i {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  /* Marcador de cor da particula */
  .swatch {
    flex-shrink: 0;
    width: 0.875rem;
    height: 0.875rem;
    border-radius: 50%;
    background: ${({ $color }) => $color};
    box-shadow: 0 0 0 2px ${cssVar.surface};
  }

  .actions {
    display: flex;
    gap: 0.25rem;
  }

  .values {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr));
    gap: 0.25rem 0.75rem;
    font-size: 0.8125rem;
    color: ${cssVar.textSecondary};
    font-variant-numeric: tabular-nums;
  }
`;
