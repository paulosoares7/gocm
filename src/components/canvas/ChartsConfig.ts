import type { ChartOptions } from "chart.js";
import { chartColors, physicsColors } from "../../styles/chartTokens";
import { ThemePalette } from "../../styles/theme";
import { createChartOptions, pointLegend } from "./chartTheme";
import type { TangentAreaOptions } from "./plugins/tangentArea";
import type { TimeCursorOptions } from "./plugins/timeCursor";

const TIME_AXIS = "Tempo (s)";

type Colors = ReturnType<typeof chartColors>;

// Cursor vertical do instante atual da reproducao.
function timeCursor(colors: Colors, palette: ThemePalette): TimeCursorOptions {
  return {
    color: palette.primary,
    labelBackground: colors.tooltipBg,
    labelColor: colors.tooltipTitle,
  };
}

// Grafico temporal f(t) com reta tangente, area sob a curva e cursor de tempo.
function timeSeriesOptions(
  colors: Colors,
  palette: ThemePalette,
  yTitle: string,
  tangentArea: Omit<TangentAreaOptions, "labelBackground" | "labelColor">,
  withLegend = false
): ChartOptions<"line"> {
  const options = createChartOptions<"line">({
    colors,
    xTitle: TIME_AXIS,
    yTitle,
    indexHover: true,
    legend: withLegend ? pointLegend("top", "center", colors) : undefined,
  });
  return {
    ...options,
    plugins: {
      ...options.plugins,
      timeCursor: timeCursor(colors, palette),
      tangentArea: {
        ...tangentArea,
        labelBackground: colors.tooltipBg,
        labelColor: colors.tooltipTitle,
      },
    },
  };
}

function withTimeCursor<T extends "bar" | "line">(
  options: ChartOptions<T>,
  cursor: TimeCursorOptions
): ChartOptions<T> {
  return { ...options, plugins: { ...options?.plugins, timeCursor: cursor } } as ChartOptions<T>;
}

// Opcoes de todos os graficos para a paleta do tema ativo.
export function buildChartsOptions(palette: ThemePalette) {
  const colors = chartColors(palette);
  const physics = physicsColors(palette);

  return {
    firstChartOptions: createChartOptions<"bubble">({
      colors,
      xTitle: "x (m)",
      yTitle: "y (m)",
      legend: pointLegend("bottom", "start", colors),
      tooltip: false,
    }),
    secondChartOptions: createChartOptions<"scatter">({
      colors,
      xTitle: "x (m)",
      yTitle: "y (m)",
    }),
    phaseChartOptions: createChartOptions<"scatter">({
      colors,
      xTitle: "Posição (m)",
      yTitle: "Velocidade (m/s)",
      legend: pointLegend("top", "center", colors),
    }),
    EMChartOptions: withTimeCursor(
      createChartOptions<"bar">({
        colors,
        xTitle: TIME_AXIS,
        yTitle: "Energia (J)",
        legend: pointLegend("top", "center", colors),
      }),
      timeCursor(colors, palette)
    ),
    workEnergyChartOptions: createChartOptions<"line">({
      colors,
      xTitle: TIME_AXIS,
      yTitle: "Energia (J)",
      legend: pointLegend("top", "center", colors),
      indexHover: true,
    }),
    axisEnergyChartOptions: createChartOptions<"line">({
      colors,
      xTitle: TIME_AXIS,
      yTitle: "Energia (J)",
      legend: pointLegend("top", "center", colors),
      indexHover: true,
      stacked: true,
    }),
    positionChartOptions: timeSeriesOptions(colors, palette, "Posição (m)", {
      color: physics.position,
      slopeSymbol: "dr/dt",
      slopeUnit: "m/s",
      areaSymbol: "∫r dt",
      areaUnit: "m·s",
    }),
    velocityChartOptions: timeSeriesOptions(colors, palette, "Velocidade (m/s)", {
      color: physics.velocity,
      slopeSymbol: "a = dv/dt",
      slopeUnit: "m/s²",
      areaSymbol: "Δs",
      areaUnit: "m",
    }),
    acelerationChartOptions: timeSeriesOptions(colors, palette, "Aceleração (m/s²)", {
      color: physics.acceleration,
      slopeSymbol: "da/dt",
      slopeUnit: "m/s³",
      areaSymbol: "Δv",
      areaUnit: "m/s",
    }),
    momentumChartOptions: timeSeriesOptions(
      colors,
      palette,
      "Momento linear (kg·m/s)",
      {
        color: physics.velocity,
        slopeSymbol: "dp/dt = F",
        slopeUnit: "N",
        areaSymbol: "∫p dt",
        areaUnit: "kg·m",
      },
      true
    ),
  };
}
