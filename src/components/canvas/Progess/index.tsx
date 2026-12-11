import { Bar, Line } from "react-chartjs-2";

import {
  acelerationChartOptions,
  EMChartOptions,
  positionChartOptions,
  velocityChartOptions,
} from "../ChartsConfig";

import { Container } from "./styles";
import { useProgressChartsData } from "../../../hooks/useProgressChartsData";
import { ChartCard } from "../../ui/ChartCard";

import { ChartContainer, ChartContent } from "../../../styles/global";

export function Progress() {
  const {
    EMChartData,
    positionChartData,
    velocityChartData,
    acelerationChartData,
  } = useProgressChartsData();

  const charts = [
    {
      title: "Energia x tempo",
      chart: <Bar data={EMChartData} options={EMChartOptions} />,
    },
    {
      title: "Posição x tempo",
      chart: <Line data={positionChartData} options={positionChartOptions} />,
    },
    {
      title: "Velocidade x tempo",
      chart: <Line data={velocityChartData} options={velocityChartOptions} />,
    },
    {
      title: "Aceleração x tempo",
      chart: (
        <Line data={acelerationChartData} options={acelerationChartOptions} />
      ),
    },
  ];

  return (
    <ChartContainer>
      <h1>Progresso</h1>
      <ChartContent>
        <Container>
          {charts.map(({ title, chart }) => (
            <ChartCard key={title} title={title}>
              {chart}
            </ChartCard>
          ))}
        </Container>
      </ChartContent>
    </ChartContainer>
  );
}
