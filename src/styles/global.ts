import { createGlobalStyle } from "styled-components";
import { motion, palettes, paletteToCssVars } from "./theme";
import { enterAnimation, panel } from "./mixins";
import { utilityClasses } from "./utilities";
import { below } from "./breakpoints";

export const GlobalStyle = createGlobalStyle`
  /* Claro e o tema padrao; o escuro e ativado por data-theme (ThemeContext). */
  :root {
    ${paletteToCssVars(palettes.light)}
    --transition-base: ${motion.transition};

    color-scheme: light;
  }

  :root[data-theme="dark"] {
    ${paletteToCssVars(palettes.dark)}

    color-scheme: dark;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    ${below.lg`
      font-size: 87.5%;
    `}
  }

  body {
    background: var(--color-background);
    color: var(--color-text-primary);
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
    overflow: hidden; /* a rolagem acontece dentro das areas do layout em grid */
    transition: background-color ${motion.duration} ${motion.easing},
      color ${motion.duration} ${motion.easing};
  }

  h1, h2, h3, h4 {
    color: var(--color-text-primary);
  }

  button {
    cursor: pointer;
    font: inherit;
  }

  [disabled] {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ::selection {
    background: rgba(56, 189, 248, 0.35);
  }

  ::-webkit-scrollbar {
    width: 10px;
    height: 10px;
    background: var(--color-background);
  }
  ::-webkit-scrollbar-track,
  ::-webkit-scrollbar-corner {
    background: var(--color-background);
  }
  ::-webkit-scrollbar-thumb {
    background: var(--color-border);
    border-radius: 5px;
    transition: var(--transition-base);
  }
  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-text-secondary);
  }

  /* Graficos: gestos de toque (pinca) tratados pelo chartjs-plugin-zoom. */
  canvas {
    touch-action: none;
  }

  input[type=number]::-webkit-inner-spin-button,
  input[type=number]::-webkit-outer-spin-button {
    -webkit-appearance: none;
  }

  ${utilityClasses}

  /* ---------- react-modal ---------- */
  .react-modal-overlay {
    background: var(--color-overlay);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    position: fixed;
    inset: 0;
    z-index: 60;
    padding: 1rem;

    display: flex;
    align-items: center;
    justify-content: center;
  }

  .react-modal-content {
    ${panel}
    ${enterAnimation}
    width: min(27rem, 100%);
    max-height: 100%;
    overflow-y: auto;
    padding: 2rem;
    position: relative;
    outline: none;

    ${below.sm`
      padding: 1.125rem;
    `}
  }
`;
