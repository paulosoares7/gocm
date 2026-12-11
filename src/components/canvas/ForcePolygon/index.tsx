import { useForcePolygon } from "../../../hooks/useForcePolygon";
import { formatQuantity } from "../../../utils/format";
import { cssVar } from "../../../styles/theme";
import type { Vector2 } from "../../../engine/vectors";
import { Panel } from "./styles";

const VIEW = 100; // lado do viewBox (unidades SVG)
const PAD = 12;
const HEAD = 6; // tamanho da ponta da seta (unidades SVG)

// Ponta de seta em `to`, apontando na direcao from -> to (geometria de desenho).
function arrowHead(from: Vector2, to: Vector2): string {
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const left = angle + Math.PI * 0.85;
  const right = angle - Math.PI * 0.85;
  return [
    `${to.x},${to.y}`,
    `${to.x + HEAD * Math.cos(left)},${to.y + HEAD * Math.sin(left)}`,
    `${to.x + HEAD * Math.cos(right)},${to.y + HEAD * Math.sin(right)}`,
  ].join(" ");
}

// Poligono de forcas: cada forca parte da cabeca da anterior; a resultante
// fecha o poligono, ligando a origem a cabeca da ultima forca.
export function ForcePolygon() {
  const { edges, resultant, bounds } = useForcePolygon();
  const span = Math.max(bounds.xMax - bounds.xMin, bounds.yMax - bounds.yMin);
  if (edges.length === 0 || span === 0) return null;

  // Mundo -> SVG: escala isometrica, centralizada, eixo y para cima.
  const k = (VIEW - PAD * 2) / span;
  const cx = (bounds.xMin + bounds.xMax) / 2;
  const cy = (bounds.yMin + bounds.yMax) / 2;
  const toSvg = (p: Vector2): Vector2 => ({
    x: VIEW / 2 + (p.x - cx) * k,
    y: VIEW / 2 - (p.y - cy) * k,
  });

  const drawArrow = (from: Vector2, to: Vector2, color: string, width: number, key: string, dash?: string) => {
    const a = toSvg(from);
    const b = toSvg(to);
    if (Math.hypot(b.x - a.x, b.y - a.y) < 0.5) return null;
    return (
      <g key={key}>
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />
        <polygon points={arrowHead(a, b)} fill={color} />
      </g>
    );
  };

  const origin = toSvg({ x: 0, y: 0 });

  return (
    <Panel aria-label="Polígono de forças">
      <svg viewBox={`0 0 ${VIEW} ${VIEW}`} role="img" aria-hidden="true">
        <circle cx={origin.x} cy={origin.y} r={2} fill={cssVar.textSecondary} />
        {drawArrow(resultant.from, resultant.to, cssVar.force, 2.5, "resultant", "4 3")}
        {edges.map((edge, i) => drawArrow(edge.from, edge.to, edge.color, 1.75, `edge-${i}`))}
      </svg>
      <figcaption>
        Polígono de forças (cabeça‑cauda)
        <br />
        <strong>{formatQuantity("ΣF", resultant.magnitude, "N")}</strong>
      </figcaption>
    </Panel>
  );
}
