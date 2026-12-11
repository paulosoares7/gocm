import { Scatter } from "react-chartjs-2";
import { useChartOptions } from "../../../hooks/useChartOptions";
import { useSecondChartData } from "../../../hooks/useSecondChartData";
import { ChartPanel } from "../../ui/ChartPanel";

export function SecondChart() {
  const { secondChartData } = useSecondChartData();

  const { secondChartOptions } = useChartOptions();

  return (
    <ChartPanel title="Movimento do CM">
      <Scatter data={secondChartData} options={secondChartOptions} />
    </ChartPanel>
  );
}
