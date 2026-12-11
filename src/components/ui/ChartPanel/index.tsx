import { ReactNode } from "react";
import {
  ChartContainer,
  ChartContent,
  ChartHeader,
  ResponsiveContent,
} from "../../../styles/chartLayout";
import { resetZoomOnDoubleClick } from "../../canvas/zoom";

interface ChartPanelProps {
  title: string;
  actions?: ReactNode; // controles exibidos a direita do titulo
  children: ReactNode;
}

// Moldura padrao de grafico: titulo (+ acoes) e area responsiva.
// Duplo clique / toque duplo restaura o zoom por pinca.
export function ChartPanel({ title, actions, children }: ChartPanelProps) {
  return (
    <ChartContainer>
      <ChartHeader>
        <h1>
          <i>{title}</i>
        </h1>
        {actions}
      </ChartHeader>
      <ChartContent>
        <ResponsiveContent onDoubleClick={resetZoomOnDoubleClick}>
          {children}
        </ResponsiveContent>
      </ChartContent>
    </ChartContainer>
  );
}
