// Plugin Chart.js: cursor vertical no instante atual da reproducao, em graficos
// temporais cujos rotulos (labels) sao os instantes t[]. O relogio e um Store
// observado diretamente: o grafico e redesenhado (chart.draw) sem passar pelo React.
import type { Chart, ChartType, Plugin } from "chart.js";
import { fractionalIndex } from "../../../engine/playback";
import { formatNumber } from "../../../utils/format";
import type { Store } from "../../../utils/createStore";
import { drawLabel } from "./drawLabel";

export interface TimeCursorOptions {
  color: string;
  labelBackground: string;
  labelColor: string;
}

declare module "chart.js" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface PluginOptionsByType<TType extends ChartType> {
    timeCursor?: TimeCursorOptions;
  }
}

// Pixel horizontal de um indice fracionario (interpola entre categorias vizinhas).
function pixelAt(chart: Chart, index: number): number {
  const scale = chart.scales.x;
  const i = Math.floor(index);
  const x0 = scale.getPixelForValue(i);
  const frac = index - i;
  return frac > 0 ? x0 + (scale.getPixelForValue(i + 1) - x0) * frac : x0;
}

export function createTimeCursorPlugin<T extends ChartType>(clock: Store<number>): Plugin<T> {
  const unsubscribers = new WeakMap<Chart, () => void>();

  return {
    id: "timeCursor",
    afterInit(chart) {
      let frame = 0;
      const unsubscribe = clock.subscribe(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => chart.draw());
      });
      unsubscribers.set(chart as Chart, () => {
        cancelAnimationFrame(frame);
        unsubscribe();
      });
    },
    afterDestroy(chart) {
      unsubscribers.get(chart as Chart)?.();
      unsubscribers.delete(chart as Chart);
    },
    afterDatasetsDraw(chart, _args, options: TimeCursorOptions) {
      const t = (chart.data.labels ?? []) as number[];
      const time = clock.get();
      if (!options?.color || t.length < 2 || time <= 0) return;

      const { ctx, chartArea } = chart;
      const x = pixelAt(chart as Chart, fractionalIndex(t, time));
      if (x < chartArea.left - 0.5 || x > chartArea.right + 0.5) return;

      ctx.save();
      ctx.strokeStyle = options.color;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(x, chartArea.top);
      ctx.lineTo(x, chartArea.bottom);
      ctx.stroke();
      ctx.restore();

      const nearRight = x > chartArea.right - 70;
      drawLabel(ctx, `t = ${formatNumber(time, 2)} s`, {
        x: nearRight ? x - 4 : x + 4,
        y: chartArea.top + 10,
        align: nearRight ? "right" : "left",
        color: options.labelColor,
        background: options.labelBackground,
        accent: options.color,
      });
    },
  };
}
