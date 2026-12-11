// Plugin Chart.js para graficos temporais f(t):
//  - ao passar o cursor, desenha a reta tangente no ponto e mostra a inclinacao (df/dt);
//  - preenche a area sob a curva entre t1 (clique; padrao t = 0) e o cursor,
//    mostrando o valor da integral.
// Os calculos ficam em src/engine/derived.ts; aqui so ha desenho.
import type { Chart, ChartType, Plugin } from "chart.js";
import { derivativeAt, integrate } from "../../../engine/derived";
import { withAlpha } from "../../../styles/chartTokens";
import { formatNumber, formatQuantity } from "../../../utils/format";
import { drawLabel } from "./drawLabel";

export interface TangentAreaOptions {
  color: string;
  slopeSymbol: string; // ex.: "dv/dt"
  slopeUnit: string;
  areaSymbol: string; // ex.: "Δs"
  areaUnit: string;
  labelBackground: string;
  labelColor: string;
}

declare module "chart.js" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface PluginOptionsByType<TType extends ChartType> {
    tangentArea?: TangentAreaOptions;
  }
}

interface CursorState {
  hover: number | null; // indice sob o cursor
  anchor: number; // indice de t1
}

const states = new WeakMap<Chart<"line">, CursorState>();
const TANGENT_SPAN = 0.15; // meia largura da tangente, em fracao do intervalo de tempo

function stateOf(chart: Chart<"line">): CursorState {
  let state = states.get(chart);
  if (!state) {
    state = { hover: null, anchor: 0 };
    states.set(chart, state);
  }
  return state;
}

function series(chart: Chart<"line">) {
  const t = (chart.data.labels ?? []) as number[];
  const f = (chart.data.datasets[0]?.data ?? []) as number[];
  return { t, f, n: Math.min(t.length, f.length) };
}

function indexAt(chart: Chart<"line">, pixelX: number, n: number): number {
  const value = Number(chart.scales.x.getValueForPixel(pixelX));
  return Math.min(n - 1, Math.max(0, Math.round(value)));
}

function pixelsOf(chart: Chart<"line">) {
  return chart.getDatasetMeta(0).data.map((el) => ({ x: el.x, y: el.y }));
}

function clipToArea(chart: Chart<"line">) {
  const { ctx, chartArea } = chart;
  ctx.beginPath();
  ctx.rect(chartArea.left, chartArea.top, chartArea.width, chartArea.height);
  ctx.clip();
}

function drawArea(chart: Chart<"line">, opts: TangentAreaOptions, from: number, to: number) {
  const { ctx, chartArea, scales } = chart;
  const points = pixelsOf(chart);
  const [a, b] = from < to ? [from, to] : [to, from];
  const base = Math.min(chartArea.bottom, Math.max(chartArea.top, scales.y.getPixelForValue(0)));

  ctx.save();
  clipToArea(chart);
  ctx.beginPath();
  ctx.moveTo(points[a].x, base);
  for (let i = a; i <= b; i++) ctx.lineTo(points[i].x, points[i].y);
  ctx.lineTo(points[b].x, base);
  ctx.closePath();
  ctx.fillStyle = withAlpha(opts.color, 0.22);
  ctx.fill();

  // Marcador de t1
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = withAlpha(opts.color, 0.8);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(points[from].x, chartArea.top);
  ctx.lineTo(points[from].x, chartArea.bottom);
  ctx.stroke();
  ctx.restore();
}

function drawTangent(chart: Chart<"line">, opts: TangentAreaOptions, i: number, slope: number) {
  const { ctx, scales } = chart;
  const { t, f, n } = series(chart);
  const points = pixelsOf(chart);
  const duration = t[n - 1] - t[0];
  if (duration <= 0) return;

  const pixelsPerSecond = (points[n - 1].x - points[0].x) / duration;
  const h = duration * TANGENT_SPAN;
  const p = points[i];

  ctx.save();
  clipToArea(chart);
  ctx.strokeStyle = opts.color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(p.x - h * pixelsPerSecond, scales.y.getPixelForValue(f[i] - slope * h));
  ctx.lineTo(p.x + h * pixelsPerSecond, scales.y.getPixelForValue(f[i] + slope * h));
  ctx.stroke();

  ctx.fillStyle = opts.color;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export const tangentAreaPlugin: Plugin<"line"> = {
  id: "tangentArea",

  afterEvent(chart: Chart<"line">, args) {
    const { event } = args;
    const state = stateOf(chart);
    const { n } = series(chart);

    if (event.type === "mouseout" || !args.inChartArea || n < 2) {
      if (state.hover !== null) {
        state.hover = null;
        args.changed = true;
      }
      return;
    }
    if (event.x === null) return;

    const index = indexAt(chart, event.x, n);
    if (event.type === "click") {
      state.anchor = index;
      args.changed = true;
    }
    if (index !== state.hover) {
      state.hover = index;
      args.changed = true;
    }
  },

  beforeDatasetsDraw(chart: Chart<"line">, _args, opts: TangentAreaOptions) {
    const { hover, anchor } = stateOf(chart);
    if (hover === null || !opts || anchor === hover) return;
    drawArea(chart, opts, Math.min(anchor, series(chart).n - 1), hover);
  },

  afterDatasetsDraw(chart: Chart<"line">, _args, opts: TangentAreaOptions) {
    const state = stateOf(chart);
    if (state.hover === null || !opts) return;

    const { t, f, n } = series(chart);
    const i = state.hover;
    const anchor = Math.min(state.anchor, n - 1);
    const slope = derivativeAt(t, f, i);
    drawTangent(chart, opts, i, slope);

    const { chartArea } = chart;
    const label = { color: opts.labelColor, background: opts.labelBackground, accent: opts.color, align: "left" as const };
    drawLabel(chart.ctx, formatQuantity(opts.slopeSymbol, slope, opts.slopeUnit), {
      ...label,
      x: chartArea.left + 8,
      y: chartArea.top + 14,
    });
    if (anchor !== i) {
      const area = integrate(t, f, anchor, i);
      const range = `t: ${formatNumber(t[anchor])} → ${formatNumber(t[i])} s`;
      drawLabel(chart.ctx, `${formatQuantity(opts.areaSymbol, area, opts.areaUnit)}  (${range})`, {
        ...label,
        x: chartArea.left + 8,
        y: chartArea.top + 36,
      });
    }
  },
};
