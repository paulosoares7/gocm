import { chartColors } from "../../styles/chartTokens";
import { ThemePalette } from "../../styles/theme";
import { createChartOptions, pointLegend } from "./chartTheme";

const TIME_AXIS = "Tempo (s)";

// Opcoes de todos os graficos para a paleta do tema ativo.
export function buildChartsOptions(palette: ThemePalette) {
  const colors = chartColors(palette);

  return {
    firstChartOptions: createChartOptions({
      colors,
      xTitle: "x (m)",
      yTitle: "y (m)",
      legend: pointLegend("bottom", "start", colors),
      tooltip: false,
    }),
    secondChartOptions: createChartOptions({
      colors,
      xTitle: "x (m)",
      yTitle: "y (m)",
    }),
    EMChartOptions: createChartOptions({
      colors,
      xTitle: TIME_AXIS,
      yTitle: "Energia (J)",
      legend: pointLegend("top", "center", colors),
    }),
    positionChartOptions: createChartOptions({
      colors,
      xTitle: TIME_AXIS,
      yTitle: "Posição (m)",
    }),
    velocityChartOptions: createChartOptions({
      colors,
      xTitle: TIME_AXIS,
      yTitle: "Velocidade (m/s)",
    }),
    acelerationChartOptions: createChartOptions({
      colors,
      xTitle: TIME_AXIS,
      yTitle: "Aceleração (m/s²)",
    }),
  };
}
