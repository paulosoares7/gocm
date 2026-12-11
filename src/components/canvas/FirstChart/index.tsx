import { Bubble } from "react-chartjs-2";

import { firstChartOptions } from "../ChartsConfig";
import { useFirstChartData } from "../../../hooks/useFirstChartData";
import { ChartPanel } from "../../ui/ChartPanel";

export function FirstChart() {
  const { firstChartData } = useFirstChartData();

  return (
    <ChartPanel title="Posição do CM">
      <Bubble data={firstChartData} options={firstChartOptions} />
    </ChartPanel>
  );
}
