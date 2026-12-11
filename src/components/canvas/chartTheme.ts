// Tema e fabricas de opcoes dos graficos (Chart.js).
import { CHART_ANIMATION, chartColors } from "../../styles/chartTokens";

type ChartColors = ReturnType<typeof chartColors>;

export function buildAxis(title: string, c: ChartColors) {
  return {
    border: {
      color: c.axisLine,
    },
    ticks: {
      color: c.tick,
    },
    grid: {
      tickColor: c.tickMark,
      tickLength: 7,
      color: c.grid,
    },
    title: {
      color: c.axisTitle,
      display: true,
      text: title,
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
      pointStyle: "circle",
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
}

export function createChartOptions({
  colors,
  xTitle,
  yTitle,
  legend,
  tooltip = true,
}: ChartOptionsConfig) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: CHART_ANIMATION,
    transitions: {
      active: { animation: { duration: CHART_ANIMATION.duration } },
    },
    scales: {
      y: buildAxis(yTitle, colors),
      x: buildAxis(xTitle, colors),
    },
    layout: {
      padding: 2,
    },
    plugins: {
      legend: legend ?? { display: false },
      tooltip: { enabled: tooltip, ...tooltipStyle(colors) },
    },
  };
}
