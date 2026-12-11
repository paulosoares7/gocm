import { createGlobalStyle } from "styled-components";
import { motion, palettes, paletteToCssVars } from "./theme";
import { enterAnimation, panel } from "./mixins";
import { utilityClasses } from "./utilities";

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
    @media (max-width: 1080px) {
      font-size: 87.5%;
    }
  }

  body {
    background: var(--color-background);
    color: var(--color-text-primary);
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
    max-width: 1920px;
    margin: 0 auto;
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
    max-width: 1920px;
    max-height: 768px;
    margin: 0 auto;

    position: fixed;
    inset: 0;

    display: flex;
    align-items: center;
    justify-content: center;

    @media (max-width: 768px) {
      max-height: 1024px;
    }
  }

  .react-modal-content {
    ${panel}
    ${enterAnimation}
    width: 27rem;
    max-width: 576px;
    padding: 2rem;
    position: relative;
    outline: none;

    @media (max-width: 768px) {
      margin-bottom: 25%;
    }
    @media (max-width: 375px) {
      width: 25rem;
      text-align: center;
      margin-bottom: 25%;
      padding: 1.125rem;
    }
  }

  /* Modificador do overlay base: painel lateral alinhado a esquerda */
  .react-modal-overlay--aside {
    justify-content: left;
  }
  .react-modal-content-aside {
    ${enterAnimation}
    width: 16rem;
    height: calc(100vh - 3.5rem);
    max-height: 768px;
    padding: 0;
    position: relative;
    top: 28px;
    bottom: 0;
    outline: none;

    @media (max-width: 768px) {
      height: calc(100vh - 42px);
      max-height: 1024px;
    }
    @media (max-width: 375px) {
      height: 100%;
      width: 100%;
      top: 0;
    }
  }
`;
