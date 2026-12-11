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

export const Content = styled.div`
  max-width: 1220px;
  height: 3.5rem;
  margin: 0 auto;
  padding: 0 2rem;

  display: flex;
  align-items: center;
  justify-content: space-between;

  img {
    max-height: 40px;
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .svgBox {
    width: 7rem;
    display: flex;
    align-items: center;
    justify-content: space-between;

    button {
      margin: 0 auto;
      color: ${cssVar.primary};
    }
    svg {
      height: 2.25rem;
      width: 2.25rem;
    }
  }

  nav {
    width: 12rem;
    height: 3.5rem;
    padding: 0.125rem 0.5rem;

    display: flex;
    align-items: center;
    justify-content: center;

    a {
      display: inline-block;
      position: relative;
      height: 3.5rem;
      padding: 0.35rem 0;
      margin: 0 0.25rem;
      color: ${cssVar.textSecondary};
      transition: ${cssVar.transition};

      svg {
        width: 2.5rem;
        height: 3rem;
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

  @media (max-width: 375px) {
    img {
      display: none;
    }
    .actions {
      gap: 0.25rem;
    }
    nav {
      margin-left: 3.5rem;
      margin-right: 1rem;
    }
  }
`;
