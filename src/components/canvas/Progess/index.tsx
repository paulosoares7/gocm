import { useMemo } from "react";
import { Bar, Line } from "react-chartjs-2";

import { useProgressChartsData } from "../../../hooks/useProgressChartsData";
import { useChartOptions } from "../../../hooks/useChartOptions";
import { usePlayback } from "../../../hooks/PlaybackContext";
import { ChartCard } from "../../ui/ChartCard";
import { tangentAreaPlugin } from "../plugins/tangentArea";
import { createTimeCursorPlugin } from "../plugins/timeCursor";

import { ChartContainer, ChartContent, ChartGrid } from "../../../styles/chartLayout";

export function Progress() {
  const {
    EMChartData,
    positionChartData,
    velocityChartData,
    acelerationChartData,
    momentumChartData,
  } = useProgressChartsData();
  const {
    EMChartOptions,
    positionChartOptions,
    velocityChartOptions,
    acelerationChartOptions,
    momentumChartOptions,
  } = useChartOptions();

  // Cursor de tempo sincronizado com a reproducao (um plugin por tipo de grafico).
  const { clock } = usePlayback();
  const { linePlugins, barPlugins } = useMemo(
    () => ({
      linePlugins: [tangentAreaPlugin, createTimeCursorPlugin<"line">(clock)],
      barPlugins: [createTimeCursorPlugin<"bar">(clock)],
    }),
    [clock]
  );

  const lineCharts = [
    { title: "Posição x tempo", data: positionChartData, options: positionChartOptions },
    { title: "Velocidade x tempo", data: velocityChartData, options: velocityChartOptions },
    { title: "Aceleração x tempo", data: acelerationChartData, options: acelerationChartOptions },
    {
      title: "Momento linear e impulso (Δp = J)",
      data: momentumChartData,
      options: momentumChartOptions,
    },
  ];

  return (
    <ChartContainer>
      <h1>Progresso</h1>
      <ChartContent>
        <ChartGrid>
          <p className="hint">
            Passe o cursor sobre x(t), v(t), a(t) ou p(t) para ver a reta tangente e a
            área sob a curva; clique para fixar o instante inicial t₁. A linha
            tracejada acompanha o instante da reprodução.
          </p>
          <ChartCard title="Energia x tempo">
            <Bar data={EMChartData} options={EMChartOptions} plugins={barPlugins} />
          </ChartCard>
          {lineCharts.map(({ title, data, options }) => (
            <ChartCard key={title} title={title}>
              <Line data={data} options={options} plugins={linePlugins} />
            </ChartCard>
          ))}
        </ChartGrid>
      </ChartContent>
    </ChartContainer>
  );
}
