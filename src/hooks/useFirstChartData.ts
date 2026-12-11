import { useContext } from "react";
import { ParticulesContext } from "../types/Types";
import { useSimulation } from "./SimulationContext";
import { CM_COLOR, CM_RADIUS, PARTICLE_RADIUS } from "../styles/chartTokens";

export function useFirstChartData() {
  const { particules } = useContext(ParticulesContext);
  const { x, y } = useSimulation().centerOfMass;
  const firstChartDataSets = particules.map((particule, i) => ({
    label: particule.nameParticule,
    data: [
      {
        x: Number(particule.positionX),
        y: Number(particule.positionY),
        r: PARTICLE_RADIUS,
      },
    ],
    backgroundColor: particule.background,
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
    backgroundColor: CM_COLOR,
  };

  firstChartDataSets.push(cmDataSets);

  const firstChartData = {
    datasets: firstChartDataSets,
  };

  return { firstChartData };
}
