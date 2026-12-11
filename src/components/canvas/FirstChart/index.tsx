import { useMemo } from "react";
import { Bubble } from "react-chartjs-2";

import { useChartOptions } from "../../../hooks/useChartOptions";
import { useFirstChartData } from "../../../hooks/useFirstChartData";
import { useFirstChartVectors } from "../../../hooks/useFirstChartVectors";
import { useIsometricScale } from "../../../hooks/useIsometricScale";
import { useVectorVisibility } from "../../../hooks/useVectorVisibility";
import { ChartFrame } from "../../../styles/chartLayout";
import { ChartPanel } from "../../ui/ChartPanel";
import { VectorToggles } from "../../ui/VectorToggles";
import { withAxisBounds } from "../chartTheme";
import { vectorArrowsPlugin } from "../plugins/vectorArrows";
import { ForcePolygon } from "../ForcePolygon";

export function FirstChart() {
  const { firstChartData, points } = useFirstChartData();
  const { firstChartOptions } = useChartOptions();
  const { visibility, toggle } = useVectorVisibility();
  const vectorArrows = useFirstChartVectors(visibility);
  const { containerRef, bounds, measurePlugin } = useIsometricScale<"bubble">(points, 0.3);

  const options = useMemo(() => {
    const bounded = withAxisBounds(firstChartOptions, bounds);
    return { ...bounded, plugins: { ...bounded.plugins, vectorArrows } };
  }, [firstChartOptions, bounds, vectorArrows]);

  const plugins = useMemo(() => [measurePlugin, vectorArrowsPlugin], [measurePlugin]);

  return (
    <ChartPanel
      title="Posição do CM"
      actions={<VectorToggles visibility={visibility} onToggle={toggle} />}
    >
      <ChartFrame ref={containerRef}>
        <Bubble data={firstChartData} options={options} plugins={plugins} />
        {visibility.polygon && <ForcePolygon />}
      </ChartFrame>
    </ChartPanel>
  );
}
