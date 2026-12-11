// Rotulo em "pilula" desenhado no canvas (usado pelos plugins de grafico).
import { Chart } from "chart.js";

interface LabelStyle {
  x: number;
  y: number;
  color: string;
  background: string;
  accent?: string; // cor da borda (grandeza fisica)
  align?: "center" | "left" | "right"; // posicao de x em relacao ao rotulo
}

const PADDING_X = 6;
const HEIGHT = 18;

export function drawLabel(ctx: CanvasRenderingContext2D, text: string, style: LabelStyle) {
  ctx.save();
  ctx.font = `600 11px ${Chart.defaults.font.family}`;
  const width = ctx.measureText(text).width + PADDING_X * 2;
  const left =
    style.align === "left" ? style.x : style.align === "right" ? style.x - width : style.x - width / 2;
  const top = style.y - HEIGHT / 2;

  ctx.fillStyle = style.background;
  ctx.strokeStyle = style.accent ?? style.background;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.rect(left, top, width, HEIGHT);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = style.color;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText(text, left + PADDING_X, style.y + 0.5);
  ctx.restore();
}
