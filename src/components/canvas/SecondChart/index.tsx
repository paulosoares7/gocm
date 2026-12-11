import { Scatter } from "react-chartjs-2";
import { secondChartOptions } from "../ChartsConfig";
import { useSecondChartData } from "../../../hooks/useSecondChartData";
import { ChartPanel } from "../../ui/ChartPanel";

export function SecondChart() {
  const { secondChartData } = useSecondChartData();

  return (
    <ChartPanel title="Movimento do CM">
      <Scatter data={secondChartData} options={secondChartOptions} />
    </ChartPanel>
  );
}
