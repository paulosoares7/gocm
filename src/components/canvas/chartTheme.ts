// Tema e fabricas de opcoes dos graficos (Chart.js v4).
import type { ChartOptions, ChartType } from "chart.js";
import { CHART_ANIMATION, chartColors } from "../../styles/chartTokens";
import type { Bounds } from "../../utils/isometric";
import { PINCH_ZOOM } from "./zoom";

type ChartColors = ReturnType<typeof chartColors>;

// Eixo cartesiano na sintaxe v4: a linha do eixo fica em `border`
// (substitui grid.borderColor / grid.drawBorder da v3).
export function buildAxis(title: string, c: ChartColors) {
  return {
    border: {
      display: true,
      color: c.axisLine,
    },
    ticks: {
      color: c.tick,
    },
    grid: {
      color: c.grid,
      tickColor: c.tickMark,
      tickLength: 7,
    },
    title: {
      display: true,
      text: title,
      color: c.axisTitle,
    },
  };
}

type LegendPosition = "top" | "bottom";
type LegendAlign = "start" | "center";

// Legenda com marcadores circulares.
export function pointLegend(
  position: LegendPosition,
  align: LegendAlign,
  c: ChartColors
) {
  return {
    display: true,
    position,
    align,
    labels: {
      color: c.legendLabel,
      usePointStyle: true,
      pointStyle: "circle" as const,
      textAlign: "left" as const,
    },
  };
}

const tooltipStyle = (c: ChartColors) => ({
  backgroundColor: c.tooltipBg,
  borderColor: c.tooltipBorder,
  borderWidth: 1,
  titleColor: c.tooltipTitle,
  bodyColor: c.tooltipBody,
  padding: 8,
  cornerRadius: 6,
});

interface ChartOptionsConfig {
  colors: ChartColors;
  xTitle: string;
  yTitle: string;
  legend?: ReturnType<typeof pointLegend>; // omitida: legenda oculta
  tooltip?: boolean; // padrao: habilitado
  indexHover?: boolean; // tooltip/hover por instante (graficos temporais)
  stacked?: boolean; // series empilhadas no eixo y
}

// Opcoes tipadas pelo tipo de grafico (bar, line, bubble, scatter).
export function createChartOptions<T extends ChartType>({
  colors,
  xTitle,
  yTitle,
  legend,
  tooltip = true,
  indexHover = false,
  stacked = false,
}: ChartOptionsConfig): ChartOptions<T> {
  const options: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: CHART_ANIMATION,
    transitions: {
      active: { animation: { duration: CHART_ANIMATION.duration } },
    },
    scales: {
      x: buildAxis(xTitle, colors),
      y: { ...buildAxis(yTitle, colors), stacked },
    },
    interaction: indexHover
      ? { mode: "index", intersect: false }
      : { mode: "nearest", intersect: true },
    layout: {
      padding: 2,
    },
    plugins: {
      legend: legend ?? { display: false },
      tooltip: { enabled: tooltip, ...tooltipStyle(colors) },
      zoom: PINCH_ZOOM,
    },
  };
  return options as ChartOptions<T>;
}

// Fixa os limites dos eixos x e y (escala isometrica dos graficos espaciais).
export function withAxisBounds<T extends ChartType>(
  options: ChartOptions<T>,
  b: Bounds
): ChartOptions<T> {
  const scales = (options?.scales ?? {}) as Record<string, object>;
  return {
    ...options,
    scales: {
      ...scales,
      x: { ...scales.x, min: b.xMin, max: b.xMax },
      y: { ...scales.y, min: b.yMin, max: b.yMax },
    },
  } as ChartOptions<T>;
}
