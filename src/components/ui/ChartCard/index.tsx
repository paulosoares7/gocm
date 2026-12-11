import { ReactNode } from "react";
import { resetZoomOnDoubleClick } from "../../canvas/zoom";
import { Content } from "./styles";

interface ChartCardProps {
  title: string;
  children: ReactNode;
}

// Cartao de grafico com subtitulo (grades de Progresso e Energia).
// Largura fluida e proporcao fixa; duplo toque restaura o zoom.
export function ChartCard({ title, children }: ChartCardProps) {
  return (
    <Content onDoubleClick={resetZoomOnDoubleClick}>
      <h3>
        <i>{title}</i>
      </h3>
      <div className="chartBody">{children}</div>
    </Content>
  );
}
