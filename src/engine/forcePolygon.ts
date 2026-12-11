// Poligono de forcas: soma vetorial cabeca-cauda das forcas aplicadas.
// Cada forca comeca onde a anterior termina; a resultante liga a origem
// a cabeca da ultima forca. Codigo puro, sem UI.
import { magnitude, Vector2 } from "./vectors";

export interface PolygonEdge {
  from: Vector2; // cauda
  to: Vector2; // cabeca
  magnitude: number;
}

export interface ForcePolygon {
  edges: PolygonEdge[];
  resultant: PolygonEdge; // da origem a cabeca da ultima forca
  bounds: { xMin: number; xMax: number; yMin: number; yMax: number };
}

export function forcePolygon(forces: Vector2[]): ForcePolygon {
  const edges: PolygonEdge[] = [];
  let head: Vector2 = { x: 0, y: 0 };
  const xs = [0];
  const ys = [0];

  forces.forEach((f) => {
    const to = { x: head.x + f.x, y: head.y + f.y };
    edges.push({ from: head, to, magnitude: magnitude(f.x, f.y) });
    xs.push(to.x);
    ys.push(to.y);
    head = to;
  });

  return {
    edges,
    resultant: { from: { x: 0, y: 0 }, to: head, magnitude: magnitude(head.x, head.y) },
    bounds: {
      xMin: Math.min(...xs),
      xMax: Math.max(...xs),
      yMin: Math.min(...ys),
      yMax: Math.max(...ys),
    },
  };
}
