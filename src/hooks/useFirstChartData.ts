import { useContext, useMemo } from "react";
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

  return useMemo(() => {
    const cmColor = physicsColors(palette).force; // Centro de massa (resultante)
    const particleDataSets = particules.map((particule) => ({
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
    const cmDataSet = {
      label: "CM",
      data: [{ x, y, r: CM_RADIUS }],
      backgroundColor: cmColor,
      hoverBackgroundColor: cmColor,
      borderColor: palette.textPrimary,
      borderWidth: 2,
    };

    const datasets = [...particleDataSets, cmDataSet];
    // Pontos usados para os limites da escala isometrica.
    const points = datasets.map((dataset) => dataset.data[0]);

    return { firstChartData: { datasets }, points };
  }, [particules, x, y, palette]);
}
