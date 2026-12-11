import { useSimulation } from "./SimulationContext";
import { useTheme } from "./ThemeContext";
import { impulse, momentumMagnitude } from "../engine/derived";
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
  const { simulation, centerOfMass } = useSimulation();
  const { t, r, vx, vy, velocityV, accelerationA, kineticEnergy } = simulation;
  const { mr, fx, fy } = centerOfMass;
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

  // Momento linear p(t) = M·|v| e impulso acumulado |J(t)| = |F|·t (J = Δp).
  const momentumChartData = {
    labels: t,
    datasets: [
      lineDataset("Momento linear p = M·v", momentumMagnitude(mr, vx, vy), colors.velocity),
      {
        ...lineDataset("Impulso J = ∫F dt", impulse(fx, fy, t), colors.force),
        borderDash: [6, 4],
        backgroundColor: withAlpha(colors.force, 0.6),
      },
    ],
  };

  return {
    EMChartData,
    momentumChartData,
    positionChartData,
    velocityChartData,
    acelerationChartData,
  };
}
