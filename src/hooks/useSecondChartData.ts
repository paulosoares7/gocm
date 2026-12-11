import { useSimulation } from "./SimulationContext";

export function useSecondChartData() {
  const { newData } = useSimulation().simulation;

  const secondChartData = {
    datasets: [
      {
        label: "Movimento do Centro de Massa",
        data: newData,
        backgroundColor: "#04D361",
      },
    ],
  };

  return { secondChartData };
}
