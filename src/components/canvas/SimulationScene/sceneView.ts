// Geometria de desenho da cena (mundo em metros -> pixels), sem fisica.
import { Bounds, isometricBounds, Point } from "../../../utils/isometric";

export interface SceneView {
  bounds: Bounds; // limites visiveis (isometricos)
  toX: (x: number) => number;
  toY: (y: number) => number;
}

// Escala isometrica: o mesmo metro/pixel nos dois eixos; y cresce para cima.
export function createView(b: Bounds, width: number, height: number): SceneView {
  const bounds = isometricBounds(b, width, height);
  const scale = width / (bounds.xMax - bounds.xMin);
  return {
    bounds,
    toX: (x) => (x - bounds.xMin) * scale,
    toY: (y) => height - (y - bounds.yMin) * scale,
  };
}

// Passo "redondo" da grade (1, 2 ou 5 x 10^n) para ~`target` divisoes.
export function niceStep(span: number, target = 8): number {
  const raw = span / target;
  if (!(raw > 0)) return 1;
  const magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / magnitude;
  return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * magnitude;
}

export function strokePath(
  ctx: CanvasRenderingContext2D,
  view: SceneView,
  points: Point[],
  style: { color: string; width: number; dash?: number[] }
) {
  if (points.length < 2) return;
  ctx.save();
  ctx.strokeStyle = style.color;
  ctx.lineWidth = style.width;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.setLineDash(style.dash ?? []);
  ctx.beginPath();
  points.forEach((p, i) => {
    const x = view.toX(p.x);
    const y = view.toY(p.y);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.restore();
}

// Seta em pixels de (x0, y0) ate (x1, y1).
export function drawArrow(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  color: string,
  width = 2.5
) {
  const length = Math.hypot(x1 - x0, y1 - y0);
  if (length < 1) return;
  const angle = Math.atan2(y1 - y0, x1 - x0);
  const head = Math.min(10, length * 0.45);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1 - Math.cos(angle) * head * 0.6, y1 - Math.sin(angle) * head * 0.6);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - head * Math.cos(angle - 0.45), y1 - head * Math.sin(angle - 0.45));
  ctx.lineTo(x1 - head * Math.cos(angle + 0.45), y1 - head * Math.sin(angle + 0.45));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawDisc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  fill: string,
  outline: string
) {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
