import { ReactNode } from "react";
import {
  ChartContainer,
  ChartContent,
  ResponsiveContent,
} from "../../../styles/chartLayout";

interface ChartPanelProps {
  title: string;
  children: ReactNode;
}

// Moldura padrao de grafico: titulo + area responsiva.
export function ChartPanel({ title, children }: ChartPanelProps) {
  return (
    <ChartContainer>
      <h1>
        <i>{title}</i>
      </h1>
      <ChartContent>
        <ResponsiveContent>{children}</ResponsiveContent>
      </ChartContent>
    </ChartContainer>
  );
}
