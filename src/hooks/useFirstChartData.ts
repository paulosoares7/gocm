import { useContext } from "react";
import { ParticulesContext } from "../types/Types";
import { useSimulation } from "./SimulationContext";
import { useTheme } from "./ThemeContext";
import {
  CM_RADIUS,
  PARTICLE_RADIUS,
  physicsColors,
  withAlpha,
} from "../styles/chartTokens";

export function useFirstChartData() {
  const { particules } = useContext(ParticulesContext);
  const { x, y } = useSimulation().centerOfMass;
  const { palette } = useTheme();
  const cmColor = physicsColors(palette).force; // Centro de massa (resultante)
  const firstChartDataSets = particules.map((particule, i) => ({
    label: particule.nameParticule,
    data: [
      {
        x: Number(particule.positionX),
        y: Number(particule.positionY),
        r: PARTICLE_RADIUS,
      },
    ],
    backgroundColor: withAlpha(particule.background, 0.85),
    hoverBackgroundColor: particule.background,
    borderColor: palette.markerOutline,
    borderWidth: 2,
  }));
  const cmDataSets = {
    label: "CM",
    data: [
      {
        x: x,
        y: y,
        r: CM_RADIUS,
      },
    ],
    backgroundColor: cmColor,
    hoverBackgroundColor: cmColor,
    borderColor: palette.textPrimary,
    borderWidth: 2,
  };

  firstChartDataSets.push(cmDataSets);

  const firstChartData = {
    datasets: firstChartDataSets,
  };

  return { firstChartData };
}
