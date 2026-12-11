import { Bar, Line } from "react-chartjs-2";

import { useProgressChartsData } from "../../../hooks/useProgressChartsData";
import { useChartOptions } from "../../../hooks/useChartOptions";
import { ChartCard } from "../../ui/ChartCard";
import { tangentAreaPlugin } from "../plugins/tangentArea";

import { ChartContainer, ChartContent, ChartGrid } from "../../../styles/chartLayout";

const TANGENT_PLUGINS = [tangentAreaPlugin];

export function Progress() {
  const {
    EMChartData,
    positionChartData,
    velocityChartData,
    acelerationChartData,
  } = useProgressChartsData();
  const {
    EMChartOptions,
    positionChartOptions,
    velocityChartOptions,
    acelerationChartOptions,
  } = useChartOptions();

  const charts = [
    {
      title: "Energia x tempo",
      chart: <Bar data={EMChartData} options={EMChartOptions} />,
    },
    {
      title: "Posição x tempo",
      chart: (
        <Line data={positionChartData} options={positionChartOptions} plugins={TANGENT_PLUGINS} />
      ),
    },
    {
      title: "Velocidade x tempo",
      chart: (
        <Line data={velocityChartData} options={velocityChartOptions} plugins={TANGENT_PLUGINS} />
      ),
    },
    {
      title: "Aceleração x tempo",
      chart: (
        <Line
          data={acelerationChartData}
          options={acelerationChartOptions}
          plugins={TANGENT_PLUGINS}
        />
      ),
    },
  ];

  return (
    <ChartContainer>
      <h1>Progresso</h1>
      <ChartContent>
        <ChartGrid>
          <p className="hint">
            Passe o cursor sobre x(t), v(t) ou a(t) para ver a reta tangente e a
            área sob a curva; clique para fixar o instante inicial t₁.
          </p>
          {charts.map(({ title, chart }) => (
            <ChartCard key={title} title={title}>
              {chart}
            </ChartCard>
          ))}
        </ChartGrid>
      </ChartContent>
    </ChartContainer>
  );
}
