import styled from "styled-components";
import { cssVar } from "../../../styles/theme";

export const Container = styled.header`
  background: ${cssVar.surfaceTranslucent};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${cssVar.border};
  height: 3.5rem;
  position: relative;
  z-index: 20;
`;

export const Divider = styled.span`
  width: 1px;
  height: 1.5rem;
  margin: 0 0.25rem;
  background: ${cssVar.border};
`;

export const Content = styled.div`
  max-width: 1220px;
  height: 3.5rem;
  margin: 0 auto;
  padding: 0 2rem;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  img {
    max-height: 40px;
  }

  /* Grupo de acoes: Lista, Adicionar, Relatorio | Tema */
  .actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;

    button {
      width: 2.25rem;
      height: 2.25rem;
    }
  }

  .primaryAction {
    color: ${cssVar.primary};
    border-color: ${cssVar.primary};
  }

  .withBadge {
    position: relative;
  }

  .badge {
    position: absolute;
    top: -0.375rem;
    right: -0.375rem;
    min-width: 1.125rem;
    height: 1.125rem;
    padding: 0 0.25rem;
    border-radius: 999px;
    font-size: 0.6875rem;
    font-weight: 600;
    line-height: 1.125rem;
    text-align: center;
    background: ${cssVar.primary};
    color: ${cssVar.background};
    pointer-events: none;
  }

  nav {
    height: 3.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;

    a {
      position: relative;
      height: 3.5rem;
      padding: 0 0.75rem;
      display: inline-flex;
      align-items: center;
      color: ${cssVar.textSecondary};
      transition: ${cssVar.transition};

      svg {
        color: inherit;
        transition: ${cssVar.transition};
      }

      &::after {
        content: "";
        position: absolute;
        bottom: 1px;
        left: 0;
        height: 3px;
        width: 100%;
        border-radius: 3px 3px 0 0;
        background: ${cssVar.primary};
        transform: scaleX(0);
        transition: ${cssVar.transition};
      }

      &:hover {
        color: ${cssVar.textPrimary};
        svg {
          transform: translateY(-1px);
        }
      }
      &:active svg {
        transform: scale(0.98);
      }
      &:hover::after {
        transform: scaleX(0.6);
      }
      &.active {
        color: ${cssVar.primary};
      }
      &.active::after {
        transform: scaleX(1);
      }
    }
  }

  @media (max-width: 640px) {
    padding: 0 0.75rem;
    gap: 0.5rem;

    img {
      display: none;
    }
    nav a {
      padding: 0 0.5rem;
    }
    .actions {
      gap: 0.25rem;
    }
  }
`;
