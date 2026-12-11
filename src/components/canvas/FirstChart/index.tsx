import { Bubble } from "react-chartjs-2";

import { useChartOptions } from "../../../hooks/useChartOptions";
import { useFirstChartData } from "../../../hooks/useFirstChartData";
import { ChartPanel } from "../../ui/ChartPanel";

export function FirstChart() {
  const { firstChartData } = useFirstChartData();

  const { firstChartOptions } = useChartOptions();

  return (
    <ChartPanel title="Posição do CM">
      <Bubble data={firstChartData} options={firstChartOptions} />
    </ChartPanel>
  );
}
