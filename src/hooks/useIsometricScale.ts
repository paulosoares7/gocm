import { useMemo, useState } from "react";
import type { ChartType, Plugin } from "chart.js";
import { useResizeObserver } from "./useResizeObserver";
import { boundsOf, isometricBounds, padBounds, Point } from "../utils/isometric";

interface Margins {
  x: number; // largura ocupada por eixos/legenda fora da area de plotagem
  y: number;
}

// Escala isometrica para graficos x-y: mede o container (ResizeObserver) e as
// margens reais do grafico (eixos, legenda) e calcula limites com o mesmo
// metro/pixel nos dois eixos. Converge em no maximo dois desenhos.
export function useIsometricScale<T extends ChartType>(points: Point[], padding = 0.15) {
  const { ref, width, height } = useResizeObserver<HTMLDivElement>();
  const [margins, setMargins] = useState<Margins>({ x: 0, y: 0 });

  const measurePlugin = useMemo<Plugin<T>>(
    () => ({
      id: "isometricMeasure",
      afterLayout(chart) {
        const { chartArea } = chart;
        if (!chartArea) return;
        const next = { x: chart.width - chartArea.width, y: chart.height - chartArea.height };
        setMargins((current) =>
          Math.abs(current.x - next.x) < 2 && Math.abs(current.y - next.y) < 2 ? current : next
        );
      },
    }),
    []
  );

  const bounds = useMemo(
    () => isometricBounds(padBounds(boundsOf(points), padding), width - margins.x, height - margins.y),
    [points, padding, width, height, margins]
  );

  return { containerRef: ref, bounds, measurePlugin };
}
