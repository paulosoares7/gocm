// Rotas dos graficos exibidas na navegacao (Header no desktop, barra inferior no mobile).
import { ComponentType } from "react";
import {
  IconCenterOfMassChart,
  IconEnergyChart,
  IconMotionChart,
  IconPhaseChart,
  IconProgressChart,
  IconProps,
  IconScene,
} from "../components/ui/Icon";

export interface ChartRoute {
  to: string;
  label: string; // rotulo completo (title / aria-label)
  short: string; // rotulo curto da barra inferior
  Icon: ComponentType<IconProps>;
}

export const CHART_ROUTES: ChartRoute[] = [
  { to: "/", label: "Centro de massa", short: "CM", Icon: IconCenterOfMassChart },
  { to: "/scene", label: "Cena animada", short: "Cena", Icon: IconScene },
  { to: "/secondChart", label: "Movimento", short: "Movimento", Icon: IconMotionChart },
  { to: "/progress", label: "Progresso", short: "Progresso", Icon: IconProgressChart },
  { to: "/phase", label: "Espaço de fase", short: "Fase", Icon: IconPhaseChart },
  { to: "/energy", label: "Energia", short: "Energia", Icon: IconEnergyChart },
];

export const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "active" : "";
