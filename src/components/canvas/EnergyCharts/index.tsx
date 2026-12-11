import { Line } from "react-chartjs-2";
import { useChartOptions } from "../../../hooks/useChartOptions";
import { useEnergyChartsData } from "../../../hooks/useEnergyChartsData";
import { ChartContainer, ChartContent, ChartGrid } from "../../../styles/chartLayout";
import { ChartCard } from "../../ui/ChartCard";

// Teorema trabalho-energia e distribuicao da energia cinetica por eixo.
export function EnergyCharts() {
  const { workEnergyData, axisEnergyData } = useEnergyChartsData();
  const { workEnergyChartOptions, axisEnergyChartOptions } = useChartOptions();

  return (
    <ChartContainer>
      <h1>Energia</h1>
      <ChartContent>
        <ChartGrid>
          <ChartCard title="Trabalho × Energia cinética (W = ΔEc)">
            <Line data={workEnergyData} options={workEnergyChartOptions} />
          </ChartCard>
          <ChartCard title="Energia cinética por eixo (Ec = Ec,x + Ec,y)">
            <Line data={axisEnergyData} options={axisEnergyChartOptions} />
          </ChartCard>
        </ChartGrid>
      </ChartContent>
    </ChartContainer>
  );
}
