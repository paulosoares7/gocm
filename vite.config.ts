import { defineConfig } from "vitest/config";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

const THEME_COLOR = "#0B1120";
const ONE_YEAR = 60 * 60 * 24 * 365;

// pdfmake 0.2.5: vfs_fonts.js grava em `this.pdfMake` (script UMD). Em ESM `this`
// e undefined, entao redirecionamos para globalThis (lido em useGeneratePDF).
const pdfmakeVfsGlobal = (): Plugin => ({
  name: "pdfmake-vfs-global",
  enforce: "pre",
  transform(code, id) {
    if (!/pdfmake[\\/]build[\\/]vfs_fonts\.js$/.test(id)) return null;
    return { code: code.replace(/\bthis\.pdfMake\b/g, "globalThis.pdfMake"), map: null };
  },
});

export default defineConfig({
  envPrefix: "VITE_",
  build: {
    outDir: "build", // diretorio publicado (vercel.json / netlify.toml)
    sourcemap: false,
    chunkSizeWarningLimit: 1600, // vfs_fonts do pdfmake (~800 kB) fica em chunk proprio
  },
  server: { port: 3000, open: true },
  preview: { port: 4173 },
  plugins: [
    react(),
    pdfmakeVfsGlobal(),
    VitePWA({
      registerType: "prompt", // UpdatePrompt pergunta antes de ativar a nova versao
      injectRegister: false, // registro feito por useRegisterSW no UpdatePrompt
      includeManifestIcons: false, // icones ja cobertos por globPatterns
      manifest: {
        id: "/",
        name: "GO-CM — Simulador de Centro de Massa",
        short_name: "GO-CM",
        description: "Simulador de centro de massa e dinamica de particulas",
        lang: "pt-BR",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "any",
        background_color: THEME_COLOR,
        theme_color: THEME_COLOR,
        categories: ["education", "science"],
        icons: [
          { src: "pwa-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "pwa-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "pwa-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
          { src: "pwa-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // Precache de todo o shell: a simulacao roda 100% no cliente.
        globPatterns: ["**/*.{js,css,html,svg,png,ico,webmanifest,woff,woff2,ttf}"],
        // Inclui o chunk de fontes do pdfmake (relatorio offline).
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallback: "/index.html", // rotas do react-router
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === "https://fonts.googleapis.com",
            handler: "StaleWhileRevalidate",
            options: { cacheName: "google-fonts-stylesheets" },
          },
          {
            urlPattern: ({ request }) => request.destination === "font",
            handler: "CacheFirst",
            options: {
              cacheName: "fonts",
              expiration: { maxEntries: 20, maxAgeSeconds: ONE_YEAR },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  test: {
    globals: true,
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
