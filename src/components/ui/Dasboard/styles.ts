import styled from "styled-components";
import { media } from "../../../styles/breakpoints";

// Layout principal em CSS Grid: header / reproducao / main (+ drawer) / barra inferior (mobile).
export const Shell = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto auto minmax(0, 1fr) auto;
  grid-template-areas:
    "header header"
    "playback playback"
    "main drawer"
    "nav nav";
  height: 100vh; /* fallback para navegadores sem dvh */
  height: 100dvh;
  max-width: 1920px;
  margin: 0 auto;
  overflow: hidden;
`;

export const Main = styled.main`
  grid-area: main;
  min-width: 0;
  min-height: 0;
  padding: 0.25rem 0.5rem;
  overflow: hidden;

  ${media.md`
    padding: 0.5rem 1rem;
  `}
`;
