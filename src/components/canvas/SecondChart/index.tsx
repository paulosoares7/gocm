import { useMemo } from "react";
import { Scatter } from "react-chartjs-2";
import { useChartOptions } from "../../../hooks/useChartOptions";
import { useIsometricScale } from "../../../hooks/useIsometricScale";
import { useSecondChartData } from "../../../hooks/useSecondChartData";
import { useGhostTrajectory } from "../../../hooks/useGhostTrajectory";
import { ChartFrame } from "../../../styles/chartLayout";
import { ChartPanel } from "../../ui/ChartPanel";
import { GhostControls } from "../../ui/GhostControls";
import { withAxisBounds } from "../chartTheme";

export function SecondChart() {
  const ghost = useGhostTrajectory();
  const { secondChartData, points } = useSecondChartData(ghost.ghost);
  const { secondChartOptions } = useChartOptions();
  const { containerRef, bounds, measurePlugin } = useIsometricScale<"scatter">(points);

  const options = useMemo(
    () => withAxisBounds(secondChartOptions, bounds),
    [secondChartOptions, bounds]
  );
  const plugins = useMemo(() => [measurePlugin], [measurePlugin]);

  return (
    <ChartPanel title="Movimento do CM" actions={<GhostControls {...ghost} />}>
      <ChartFrame ref={containerRef}>
        <Scatter data={secondChartData} options={options} plugins={plugins} />
      </ChartFrame>
    </ChartPanel>
  );
}
