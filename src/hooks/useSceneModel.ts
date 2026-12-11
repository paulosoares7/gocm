import { useContext, useMemo } from "react";
import { ParticulesContext } from "../types/Types";
import { useSimulation } from "./SimulationContext";
import { useTheme } from "./ThemeContext";
import { durationOf, particlesAt } from "../engine/playback";
import { chartColors, physicsColors } from "../styles/chartTokens";
import { boundsOf, padBounds, Point } from "../utils/isometric";

// Dados estaticos da cena animada (mudam so com a simulacao, a referencia ou o tema).
// O estado em cada instante e obtido no desenho, via engine/playback.
export function useSceneModel(ghost: Point[]) {
  const { particules } = useContext(ParticulesContext);
  const { simulation, centerOfMass } = useSimulation();
  const { palette } = useTheme();

  return useMemo(() => {
    const duration = durationOf(simulation.t);
    const extent = [
      ...simulation.newData,
      ...particlesAt(particules, 0),
      ...particlesAt(particules, duration),
      ...ghost,
    ];
    const chart = chartColors(palette);
    const physics = physicsColors(palette);

    return {
      simulation,
      particles: particules,
      ghost,
      bounds: padBounds(boundsOf(extent), 0.12),
      vMax: simulation.velocityV.reduce((max, v) => Math.max(max, v), 0),
      acceleration: { x: centerOfMass.aCmX, y: centerOfMass.aCmY },
      colors: {
        grid: chart.grid,
        axis: chart.axisLine,
        tick: chart.tick,
        labelBackground: chart.tooltipBg,
        labelColor: chart.tooltipTitle,
        outline: palette.markerOutline,
        cmOutline: palette.textPrimary,
        cm: physics.force,
        trajectory: physics.trajectory,
        velocity: physics.velocity,
        acceleration: physics.acceleration,
      },
    };
  }, [particules, simulation, centerOfMass, ghost, palette]);
}

export type SceneModel = ReturnType<typeof useSceneModel>;
