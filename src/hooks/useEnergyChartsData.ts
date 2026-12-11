import { useMemo } from "react";
import { useSimulation } from "./SimulationContext";
import { useTheme } from "./ThemeContext";
import { axisKineticEnergy, work } from "../engine/derived";
import { physicsColors, withAlpha } from "../styles/chartTokens";

function line(label: string, data: number[], color: string, extra: object = {}) {
  return {
    label,
    data,
    borderColor: color,
    backgroundColor: withAlpha(color, 0.25),
    borderWidth: 2,
    pointRadius: 0,
    pointHoverRadius: 4,
    pointHoverBackgroundColor: color,
    tension: 0.1,
    ...extra,
  };
}

// Teorema trabalho-energia (W x Ec) e distribuicao de Ec por eixo (Ec,x + Ec,y).
export function useEnergyChartsData() {
  const { simulation, centerOfMass } = useSimulation();
  const { palette } = useTheme();

  return useMemo(() => {
    const { t, x, y, vx, vy, kineticEnergy } = simulation;
    const { fx, fy, mr } = centerOfMass;
    const colors = physicsColors(palette);

    const workEnergyData = {
      labels: t,
      datasets: [
        line("Energia cinética Ec(t)", kineticEnergy, colors.energy),
        line("Trabalho W(t) = F·Δr", work(fx, fy, x, y), colors.force, {
          borderDash: [6, 4],
        }),
      ],
    };

    const axisEnergyData = {
      labels: t,
      datasets: [
        line("Ec,x = ½·M·vx²", axisKineticEnergy(mr, vx), colors.velocity, {
          fill: "origin",
        }),
        line("Ec,y = ½·M·vy²", axisKineticEnergy(mr, vy), colors.trajectory, {
          fill: "-1",
        }),
      ],
    };

    return { workEnergyData, axisEnergyData };
  }, [simulation, centerOfMass, palette]);
}
