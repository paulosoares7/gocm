import { useContext, useMemo } from "react";
import { ParticulesContext } from "../types/Types";
import { particleForces } from "../engine/derived";
import { forcePolygon } from "../engine/forcePolygon";

// Poligono de forcas (cabeca-cauda) com a cor e o nome de cada particula.
export function useForcePolygon() {
  const { particules } = useContext(ParticulesContext);

  return useMemo(() => {
    const forces = particleForces(particules);
    const polygon = forcePolygon(forces.map((f) => ({ x: f.fx, y: f.fy })));
    const edges = polygon.edges.map((edge, i) => ({
      ...edge,
      color: particules[i].background,
      name: particules[i].nameParticule,
    }));
    return { ...polygon, edges };
  }, [particules]);
}
