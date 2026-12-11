import { useMemo } from "react";
import { useSimulation } from "./SimulationContext";
import { useTheme } from "./ThemeContext";
import { physicsColors, withAlpha } from "../styles/chartTokens";

function phaseDataset(label: string, position: number[], velocity: number[], color: string) {
  return {
    label,
    data: position.map((p, i) => ({ x: p, y: velocity[i] })),
    backgroundColor: withAlpha(color, 0.8),
    borderColor: color,
    pointRadius: 2,
    pointHoverRadius: 5,
    showLine: true,
    borderWidth: 1.5,
  };
}

// Espaco de fase: velocidade em funcao da posicao, por eixo.
// Com aceleracao constante a curva e uma parabola (v^2 = 2a(p - p0)).
export function usePhaseChartData() {
  const { x, y, vx, vy } = useSimulation().simulation;
  const { palette } = useTheme();

  return useMemo(() => {
    const colors = physicsColors(palette);
    return {
      phaseChartData: {
        datasets: [
          phaseDataset("vx × x", x, vx, colors.velocity),
          phaseDataset("vy × y", y, vy, colors.trajectory),
        ],
      },
    };
  }, [x, y, vx, vy, palette]);
}
