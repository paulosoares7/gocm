import { useMemo } from "react";
import { buildChartsOptions } from "../components/canvas/ChartsConfig";
import { useTheme } from "./ThemeContext";

// Opcoes dos graficos recalculadas apenas quando o tema muda.
export function useChartOptions() {
  const { palette } = useTheme();
  return useMemo(() => buildChartsOptions(palette), [palette]);
}
