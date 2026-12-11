// Desenho de um quadro da cena. O estado fisico de cada instante vem de
// src/engine/playback (sampleAt / particlesAt); aqui so ha desenho.
import { particlesAt, sampleAt } from "../../../engine/playback";
import { magnitude } from "../../../engine/vectors";
import type { SceneModel } from "../../../hooks/useSceneModel";
import { withAlpha } from "../../../styles/chartTokens";
import { formatNumber, formatQuantity } from "../../../utils/format";
import { drawLabel } from "../plugins/drawLabel";
import { createView, drawArrow, drawDisc, niceStep, SceneView, strokePath } from "./sceneView";

const VELOCITY_MAX_PX = 80; // comprimento da seta de |v| maximo
const ACCELERATION_PX = 48; // aceleracao constante: seta de tamanho fixo (direcao)
const PARTICLE_RADIUS = 8;
const CM_RADIUS = 6;

interface Size {
  width: number;
  height: number;
}

function drawGrid(ctx: CanvasRenderingContext2D, view: SceneView, size: Size, m: SceneModel) {
  const { xMin, xMax, yMin, yMax } = view.bounds;
  const step = niceStep(Math.max(xMax - xMin, yMax - yMin));

  ctx.save();
  ctx.lineWidth = 1;
  ctx.font = "10px sans-serif";
  ctx.fillStyle = m.colors.tick;
  ctx.strokeStyle = m.colors.grid;
  ctx.beginPath();
  for (let x = Math.ceil(xMin / step) * step; x <= xMax; x += step) {
    const px = Math.round(view.toX(x)) + 0.5;
    ctx.moveTo(px, 0);
    ctx.lineTo(px, size.height);
    ctx.fillText(formatNumber(x, 2), px + 3, size.height - 4);
  }
  for (let y = Math.ceil(yMin / step) * step; y <= yMax; y += step) {
    const py = Math.round(view.toY(y)) + 0.5;
    ctx.moveTo(0, py);
    ctx.lineTo(size.width, py);
    ctx.fillText(formatNumber(y, 2), 3, py - 3);
  }
  ctx.stroke();

  // Eixos x = 0 e y = 0
  ctx.strokeStyle = m.colors.axis;
  ctx.beginPath();
  ctx.moveTo(view.toX(0), 0);
  ctx.lineTo(view.toX(0), size.height);
  ctx.moveTo(0, view.toY(0));
  ctx.lineTo(size.width, view.toY(0));
  ctx.stroke();
  ctx.restore();
}

export function drawScene(ctx: CanvasRenderingContext2D, m: SceneModel, size: Size, time: number) {
  ctx.clearRect(0, 0, size.width, size.height);
  const view = createView(m.bounds, size.width, size.height);
  const { colors, simulation } = m;
  drawGrid(ctx, view, size, m);

  // Referencia (fantasma), trajetoria completa e trilha ja percorrida
  strokePath(ctx, view, m.ghost, {
    color: withAlpha(colors.trajectory, 0.8),
    width: 2,
    dash: [6, 5],
  });
  strokePath(ctx, view, simulation.newData, {
    color: withAlpha(colors.trajectory, 0.25),
    width: 1.5,
  });
  const state = sampleAt(simulation, time);
  const trail = simulation.newData.slice(0, Math.floor(state.index) + 1);
  strokePath(ctx, view, [...trail, state], { color: colors.trajectory, width: 2.5 });

  // Particulas: deslocamento retilineo desde a posicao inicial
  const start = particlesAt(m.particles, 0);
  particlesAt(m.particles, time).forEach((p, i) => {
    const color = m.particles[i].background;
    strokePath(ctx, view, [start[i], p], { color: withAlpha(color, 0.4), width: 1.5, dash: [2, 4] });
    drawDisc(ctx, view.toX(p.x), view.toY(p.y), PARTICLE_RADIUS, color, colors.outline);
  });

  // Centro de massa e vetores v (verde) e a (ambar)
  const cx = view.toX(state.x);
  const cy = view.toY(state.y);
  const speed = magnitude(state.vx, state.vy);
  if (m.vMax > 0 && speed > 0) {
    const k = VELOCITY_MAX_PX / m.vMax; // px por m/s
    const tipX = cx + state.vx * k;
    const tipY = cy - state.vy * k;
    drawArrow(ctx, cx, cy, tipX, tipY, colors.velocity);
    drawLabel(ctx, formatQuantity("v", speed, "m/s"), {
      x: tipX + 6, y: tipY, align: "left",
      color: colors.labelColor, background: colors.labelBackground, accent: colors.velocity,
    });
  }
  const a = magnitude(m.acceleration.x, m.acceleration.y);
  if (a > 0) {
    const tipX = cx + (m.acceleration.x / a) * ACCELERATION_PX;
    const tipY = cy - (m.acceleration.y / a) * ACCELERATION_PX;
    drawArrow(ctx, cx, cy, tipX, tipY, colors.acceleration, 2);
    drawLabel(ctx, formatQuantity("a", a, "m/s²"), {
      x: tipX + 6, y: tipY + 20, align: "left",
      color: colors.labelColor, background: colors.labelBackground, accent: colors.acceleration,
    });
  }
  drawDisc(ctx, cx, cy, CM_RADIUS, colors.cm, colors.cmOutline);

  drawLabel(ctx, `t = ${formatNumber(state.t, 2)} s`, {
    x: 10, y: 16, align: "left",
    color: colors.labelColor, background: colors.labelBackground, accent: colors.trajectory,
  });
}
