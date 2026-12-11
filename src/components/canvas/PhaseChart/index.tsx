import { Scatter } from "react-chartjs-2";
import { useChartOptions } from "../../../hooks/useChartOptions";
import { usePhaseChartData } from "../../../hooks/usePhaseChartData";
import { ChartFrame } from "../../../styles/chartLayout";
import { ChartPanel } from "../../ui/ChartPanel";

// Espaco de fase: vx em funcao de x e vy em funcao de y.
export function PhaseChart() {
  const { phaseChartData } = usePhaseChartData();
  const { phaseChartOptions } = useChartOptions();

  return (
    <ChartPanel title="Espaço de fase">
      <ChartFrame>
        <Scatter data={phaseChartData} options={phaseChartOptions} />
      </ChartFrame>
    </ChartPanel>
  );
}
