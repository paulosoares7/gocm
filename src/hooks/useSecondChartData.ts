import { useMemo } from "react";
import { useSimulation } from "./SimulationContext";
import { useTheme } from "./ThemeContext";
import { physicsColors, withAlpha } from "../styles/chartTokens";

export function useSecondChartData() {
  const { newData } = useSimulation().simulation;
  const { palette } = useTheme();

  return useMemo(() => {
    const trajectory = physicsColors(palette).trajectory;
    const secondChartData = {
      datasets: [
        {
          label: "Movimento do Centro de Massa",
          data: newData,
          backgroundColor: withAlpha(trajectory, 0.8),
          borderColor: trajectory,
          pointRadius: 3,
          pointHoverRadius: 5,
          showLine: true,
          borderWidth: 1.5,
        },
      ],
    };
    return { secondChartData, points: newData };
  }, [newData, palette]);
}
