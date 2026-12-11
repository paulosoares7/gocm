import { Scatter } from "react-chartjs-2";
import { secondChartOptions } from "../ChartsConfig";
import {
  ChartContainer,
  ChartContent,
  ResponsiveContent,
} from "../../../styles/global";
import { useSecondChartData } from "../../../hooks/useSecondChartData";

export function SecondChart() {
  const { secondChartData } = useSecondChartData();
  return (
    <ChartContainer>
      <h1>
        <i>Movimento do CM</i>
      </h1>
      <ChartContent>
        <ResponsiveContent>
          <Scatter data={secondChartData} options={secondChartOptions} />
        </ResponsiveContent>
      </ChartContent>
    </ChartContainer>
  );
}
