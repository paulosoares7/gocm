import { useSimulation } from "./SimulationContext";

const LINE_COLOR = "rgb(75, 192, 192)";

function lineDataset(label: string, data: number[], tension = 0.1) {
  return { label, data, borderColor: LINE_COLOR, tension };
}

export function useProgressChartsData() {
  const { t, r, velocityV, accelerationA, kineticEnergy } =
    useSimulation().simulation;

  const EMChartData = {
    labels: t,
    datasets: [
      {
        label: "Cinética",
        data: kineticEnergy,
        backgroundColor: ["rgba(153, 102, 255, 1)"],
      },
    ],
  };

  const positionChartData = {
    labels: t,
    datasets: [lineDataset("Posição x Tempo", r)],
  };

  const velocityChartData = {
    labels: t,
    datasets: [lineDataset("Velocidade x Tempo", velocityV)],
  };

  const acelerationChartData = {
    labels: t,
    datasets: [
      { ...lineDataset("Aceleração x tempo", accelerationA, 0.4), fill: false },
    ],
  };

  return {
    EMChartData,
    positionChartData,
    velocityChartData,
    acelerationChartData,
  };
}
