import { useSimulation } from "./SimulationContext";
import { useTheme } from "./ThemeContext";
import { physicsColors, withAlpha } from "../styles/chartTokens";

function lineDataset(label: string, data: number[], color: string, tension = 0.1) {
  return {
    label,
    data,
    borderColor: color,
    backgroundColor: withAlpha(color, 0.15),
    borderWidth: 2,
    pointRadius: 0,
    pointHoverRadius: 4,
    pointHoverBackgroundColor: color,
    tension,
  };
}

export function useProgressChartsData() {
  const { t, r, velocityV, accelerationA, kineticEnergy } =
    useSimulation().simulation;
  const colors = physicsColors(useTheme().palette);

  const EMChartData = {
    labels: t,
    datasets: [
      {
        label: "Cinética",
        data: kineticEnergy,
        backgroundColor: withAlpha(colors.energy, 0.75),
        hoverBackgroundColor: colors.energy,
        borderColor: colors.energy,
        borderWidth: 1,
      },
    ],
  };

  const positionChartData = {
    labels: t,
    datasets: [lineDataset("Posição x Tempo", r, colors.position)],
  };

  const velocityChartData = {
    labels: t,
    datasets: [
      lineDataset("Velocidade x Tempo", velocityV, colors.velocity),
    ],
  };

  const acelerationChartData = {
    labels: t,
    datasets: [
      {
        ...lineDataset(
          "Aceleração x tempo",
          accelerationA,
          colors.acceleration,
          0.4
        ),
        fill: false,
      },
    ],
  };

  return {
    EMChartData,
    positionChartData,
    velocityChartData,
    acelerationChartData,
  };
}
