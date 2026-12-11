import { ReactNode } from "react";
import { Content } from "./styles";

interface ChartCardProps {
  title: string;
  children: ReactNode;
}

// Cartao de grafico com subtitulo (usado na grade da tela de Progresso).
export function ChartCard({ title, children }: ChartCardProps) {
  return (
    <Content>
      <h3>
        <i>{title}</i>
      </h3>
      {children}
    </Content>
  );
}
