// Plugin Chart.js que desenha vetores fisicos como setas sobre um grafico x-y.
//  - comprimento proporcional ao modulo (o maior vetor de cada grupo/unidade
//    ocupa o comprimento maximo; os demais, na mesma proporcao);
//  - valor do modulo acima da ponta da seta;
//  - arco discreto com o angulo de inclinacao em relacao ao eixo +x.
// As coordenadas fisicas viram pixels pelas escalas do grafico (escala isometrica).
import { Chart } from "chart.js";
import type { ChartType, Plugin } from "chart.js";
import { formatNumber } from "../../../utils/format";
import { drawLabel } from "./drawLabel";

export interface VectorArrow {
  x: number; // origem (m)
  y: number;
  dx: number; // componentes do vetor (na unidade da grandeza)
  dy: number;
  magnitude: number;
  angle: number; // inclinacao em graus, [0, 360)
  group: string; // vetores do mesmo grupo (mesma unidade) dividem a escala
  color: string;
  width: number;
  label: string; // ex.: "F = 12,5 N"
  labelLift?: number; // elevacao extra do rotulo (px), para empilhar rotulos
}

export interface VectorArrowsOptions {
  vectors: VectorArrow[];
  maxLengthRatio?: number; // comprimento maximo em fracao do menor lado da area
  labelBackground: string;
  labelColor: string;
  angleColor: string; // texto discreto do angulo
}

declare module "chart.js" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface PluginOptionsByType<TType extends ChartType> {
    vectorArrows?: VectorArrowsOptions;
  }
}

const HEAD_ANGLE = Math.PI / 6; // abertura da ponta (30 graus de cada lado)
const LABEL_GAP = 14; // distancia entre a ponta e o rotulo
const ARC_RADIUS = 20;

// Haste + ponta triangular preenchida. A ponta nunca passa de 45% do
// comprimento, para que vetores curtos continuem com formato de seta.
function drawArrow(
  ctx: CanvasRenderingContext2D,
  from: { x: number; y: number },
  to: { x: number; y: number },
  color: string,
  width: number
) {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  if (length < 1) return;
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const head = Math.min(8 + width * 2.5, length * 0.45);
  const baseX = to.x - head * Math.cos(HEAD_ANGLE) * Math.cos(angle);
  const baseY = to.y - head * Math.cos(HEAD_ANGLE) * Math.sin(angle);

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(baseX, baseY);
  ctx.stroke();

  ctx.lineJoin = "miter";
  ctx.beginPath();
  ctx.moveTo(to.x, to.y);
  ctx.lineTo(to.x - head * Math.cos(angle - HEAD_ANGLE), to.y - head * Math.sin(angle - HEAD_ANGLE));
  ctx.lineTo(to.x - head * Math.cos(angle + HEAD_ANGLE), to.y - head * Math.sin(angle + HEAD_ANGLE));
  ctx.closePath();
  ctx.fill();
}

// Referencia tracejada no eixo +x, arco ate o vetor e o valor de theta.
function drawAngle(
  ctx: CanvasRenderingContext2D,
  origin: { x: number; y: number },
  degrees: number,
  color: string,
  textColor: string
) {
  if (degrees < 0.5 || degrees > 359.5) return; // alinhado ao eixo x: sem arco
  const radians = (degrees * Math.PI) / 180;

  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(origin.x, origin.y);
  ctx.lineTo(origin.x + ARC_RADIUS + 8, origin.y);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.beginPath();
  // Canvas: y para baixo, entao o sentido anti-horario fisico e o anti-horario da tela.
  ctx.arc(origin.x, origin.y, ARC_RADIUS, 0, -radians, true);
  ctx.stroke();

  const mid = radians / 2;
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = textColor;
  ctx.font = `italic 500 10px ${Chart.defaults.font.family}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    `θ = ${formatNumber(degrees, 1)}°`,
    origin.x + Math.cos(mid) * (ARC_RADIUS + 22),
    origin.y - Math.sin(mid) * (ARC_RADIUS + 12)
  );
  ctx.restore();
}

// Maior modulo de cada grupo: define a escala de comprimento do grupo.
function maxByGroup(vectors: VectorArrow[]) {
  const max = new Map<string, number>();
  vectors.forEach((v) => max.set(v.group, Math.max(max.get(v.group) ?? 0, v.magnitude)));
  return max;
}

export const vectorArrowsPlugin: Plugin<"bubble"> = {
  id: "vectorArrows",
  afterDatasetsDraw(chart: Chart<"bubble">, _args, options: VectorArrowsOptions) {
    const vectors = (options?.vectors ?? []).filter((v) => v.magnitude > 0);
    if (vectors.length === 0) return;

    const { ctx, chartArea, scales } = chart;
    const maxLength = (options.maxLengthRatio ?? 0.22) * Math.min(chartArea.width, chartArea.height);
    const groupMax = maxByGroup(vectors);

    ctx.save();
    vectors.forEach((v) => {
      // Pixels por unidade da grandeza: identico para todos os vetores do grupo.
      const pixelsPerUnit = maxLength / (groupMax.get(v.group) || 1);
      const origin = { x: scales.x.getPixelForValue(v.x), y: scales.y.getPixelForValue(v.y) };
      const tip = {
        x: origin.x + v.dx * pixelsPerUnit,
        y: origin.y - v.dy * pixelsPerUnit, // eixo y do canvas cresce para baixo
      };

      drawAngle(ctx, origin, v.angle, v.color, options.angleColor);
      drawArrow(ctx, origin, tip, v.color, v.width);

      // Valor acima da ponta. Se a seta aponta para baixo, o rotulo sobe ao
      // lado da haste para nao cobrir a ponta.
      const pointsDown = tip.y > origin.y + 4;
      const side = v.dx >= 0 ? 1 : -1;
      drawLabel(ctx, v.label, {
        x: pointsDown ? tip.x + side * 10 : tip.x,
        y: (pointsDown ? tip.y - 4 : tip.y - LABEL_GAP) - (v.labelLift ?? 0),
        align: pointsDown ? (side > 0 ? "left" : "right") : "center",
        color: options.labelColor,
        background: options.labelBackground,
        accent: v.color,
      });
    });
    ctx.restore();
  },
};
