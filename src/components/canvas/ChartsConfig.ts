import { createChartOptions, pointLegend } from "./chartTheme";

const TIME_AXIS = "Tempo (s)";

export const firstChartOptions = createChartOptions({
  xTitle: "x (m)",
  yTitle: "y (m)",
  legend: pointLegend("bottom", "start"),
  tooltip: false,
});

export const secondChartOptions = createChartOptions({
  xTitle: "x (m)",
  yTitle: "y (m)",
});

export const EMChartOptions = createChartOptions({
  xTitle: TIME_AXIS,
  yTitle: "Energia (J)",
  legend: pointLegend("top", "center"),
});

export const positionChartOptions = createChartOptions({
  xTitle: TIME_AXIS,
  yTitle: "Posição (m)",
});

export const velocityChartOptions = createChartOptions({
  xTitle: TIME_AXIS,
  yTitle: "Velocidade (m/s)",
});

export const acelerationChartOptions = createChartOptions({
  xTitle: TIME_AXIS,
  yTitle: "Aceleração (m/s²)",
});
