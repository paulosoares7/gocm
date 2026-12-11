/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/react" />

// Variaveis de ambiente expostas ao cliente: declare aqui as chaves VITE_*
// (substituem process.env.REACT_APP_* do CRA) e leia com import.meta.env.
// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface ImportMetaEnv {}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
