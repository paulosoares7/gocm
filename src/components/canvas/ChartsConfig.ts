import type { ChartOptions } from "chart.js";
import { chartColors, physicsColors } from "../../styles/chartTokens";
import { ThemePalette } from "../../styles/theme";
import { createChartOptions, pointLegend } from "./chartTheme";
import type { TangentAreaOptions } from "./plugins/tangentArea";

const TIME_AXIS = "Tempo (s)";

type Colors = ReturnType<typeof chartColors>;

// Grafico temporal f(t) com reta tangente e area sob a curva.
function timeSeriesOptions(
  colors: Colors,
  yTitle: string,
  tangentArea: Omit<TangentAreaOptions, "labelBackground" | "labelColor">
): ChartOptions<"line"> {
  const options = createChartOptions<"line">({
    colors,
    xTitle: TIME_AXIS,
    yTitle,
    indexHover: true,
  });
  return {
    ...options,
    plugins: {
      ...options.plugins,
      tangentArea: {
        ...tangentArea,
        labelBackground: colors.tooltipBg,
        labelColor: colors.tooltipTitle,
      },
    },
  };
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
    EMChartOptions: createChartOptions<"bar">({
      colors,
      xTitle: TIME_AXIS,
      yTitle: "Energia (J)",
      legend: pointLegend("top", "center", colors),
    }),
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
    positionChartOptions: timeSeriesOptions(colors, "Posição (m)", {
      color: physics.position,
      slopeSymbol: "dr/dt",
      slopeUnit: "m/s",
      areaSymbol: "∫r dt",
      areaUnit: "m·s",
    }),
    velocityChartOptions: timeSeriesOptions(colors, "Velocidade (m/s)", {
      color: physics.velocity,
      slopeSymbol: "a = dv/dt",
      slopeUnit: "m/s²",
      areaSymbol: "Δs",
      areaUnit: "m",
    }),
    acelerationChartOptions: timeSeriesOptions(colors, "Aceleração (m/s²)", {
      color: physics.acceleration,
      slopeSymbol: "da/dt",
      slopeUnit: "m/s³",
      areaSymbol: "Δv",
      areaUnit: "m/s",
    }),
  };
}
