// Zoom por pinca nos graficos (chartjs-plugin-zoom). Roda do mouse e arraste
// ficam desligados para nao conflitar com a rolagem e com a reta tangente.
import type { MouseEvent } from "react";
import { Chart } from "chart.js";

export const PINCH_ZOOM = {
  zoom: {
    pinch: { enabled: true },
    wheel: { enabled: false },
    drag: { enabled: false },
    mode: "xy" as const,
  },
  pan: { enabled: false },
};

// Duplo clique / toque duplo restaura a escala original do grafico.
export function resetZoomOnDoubleClick(event: MouseEvent<HTMLElement>) {
  const canvas = event.currentTarget.querySelector("canvas");
  if (canvas) Chart.getChart(canvas)?.resetZoom();
}
