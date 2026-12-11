import { useContext, useMemo } from "react";
import { ParticulesContext } from "../types/Types";
import { useSimulation } from "./SimulationContext";
import { useTheme } from "./ThemeContext";
import { VectorVisibility } from "./useVectorVisibility";
import { particleForces } from "../engine/derived";
import { angleDeg, magnitude } from "../engine/vectors";
import { chartColors, physicsColors, withAlpha } from "../styles/chartTokens";
import { formatQuantity } from "../utils/format";
import type {
  VectorArrow,
  VectorArrowsOptions,
} from "../components/canvas/plugins/vectorArrows";

// Vetores do grafico do CM: forca em cada particula, resultante e aceleracao no CM.
export function useFirstChartVectors(visibility: VectorVisibility): VectorArrowsOptions {
  const { particules } = useContext(ParticulesContext);
  const { x, y, fx, fy, aCmX, aCmY } = useSimulation().centerOfMass;
  const { palette } = useTheme();

  return useMemo(() => {
    const colors = physicsColors(palette);
    const vectors: VectorArrow[] = [];

    if (visibility.forces) {
      particleForces(particules).forEach((f) =>
        vectors.push({
          x: f.x,
          y: f.y,
          dx: f.fx,
          dy: f.fy,
          magnitude: f.magnitude,
          angle: angleDeg(f.fx, f.fy),
          group: "force",
          color: withAlpha(colors.force, 0.6),
          width: 2,
          label: formatQuantity("F", f.magnitude, "N"),
        })
      );
    }
    if (visibility.resultant) {
      const fr = magnitude(fx, fy);
      vectors.push({
        x, y, dx: fx, dy: fy, magnitude: fr,
        angle: angleDeg(fx, fy),
        group: "force",
        color: colors.force,
        width: 3.5,
        label: formatQuantity("Fr", fr, "N"),
      });
    }
    if (visibility.acceleration) {
      const a = magnitude(aCmX, aCmY);
      vectors.push({
        x, y, dx: aCmX, dy: aCmY, magnitude: a,
        angle: angleDeg(aCmX, aCmY),
        group: "acceleration",
        color: colors.acceleration,
        width: 2.5,
        label: formatQuantity("a", a, "m/s²"),
        labelLift: 22, // empilha acima do rotulo da resultante (mesma direcao)
      });
    }

    const chart = chartColors(palette);
    return {
      vectors,
      labelBackground: chart.tooltipBg,
      labelColor: chart.tooltipTitle,
      angleColor: chart.tick,
    };
  }, [particules, x, y, fx, fy, aCmX, aCmY, palette, visibility]);
}
