import { useMemo } from "react";
import { useSimulation } from "./SimulationContext";
import { useTheme } from "./ThemeContext";
import { physicsColors, withAlpha } from "../styles/chartTokens";
import type { Point } from "../utils/isometric";

// Trajetoria do CM e, se houver, a trajetoria de referencia (fantasma) tracejada.
export function useSecondChartData(ghost: Point[] = []) {
  const { newData } = useSimulation().simulation;
  const { palette } = useTheme();

  return useMemo(() => {
    const trajectory = physicsColors(palette).trajectory;
    const datasets = [
      {
        label: "Movimento do Centro de Massa",
        data: newData,
        backgroundColor: withAlpha(trajectory, 0.8),
        borderColor: trajectory,
        pointRadius: 3,
        pointHoverRadius: 5,
        showLine: true,
        borderWidth: 1.5,
        borderDash: [] as number[],
      },
    ];
    if (ghost.length > 0) {
      datasets.push({
        label: "Referência",
        data: ghost,
        backgroundColor: withAlpha(trajectory, 0.5),
        borderColor: withAlpha(trajectory, 0.75),
        pointRadius: 0,
        pointHoverRadius: 3,
        showLine: true,
        borderWidth: 2,
        borderDash: [6, 5],
      });
    }
    return { secondChartData: { datasets }, points: [...newData, ...ghost] };
  }, [newData, ghost, palette]);
}
