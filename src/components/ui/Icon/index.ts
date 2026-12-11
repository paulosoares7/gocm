// Ponto unico de icones da aplicacao (lucide-react).
// Os componentes usam apenas os nomes semanticos abaixo; trocar a biblioteca
// exige alterar somente este arquivo.
import { createElement } from "react";
import {
  ChartColumn,
  ChartScatter,
  ChartSpline,
  CirclePlus,
  FileText,
  ListTree,
  Monitor,
  Moon,
  Orbit,
  Pencil,
  Sun,
  Timer,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import type { LucideIcon, LucideProps } from "lucide-react";

export const ICON_SIZE = 20;
export const ICON_STROKE_WIDTH = 1.75;

export type IconProps = LucideProps;

// Aplica o tamanho e a espessura de traco padrao (sobrescreviveis por props).
function semanticIcon(Icon: LucideIcon, displayName: string) {
  const Semantic = (props: IconProps) =>
    createElement(Icon, {
      size: ICON_SIZE,
      strokeWidth: ICON_STROKE_WIDTH,
      "aria-hidden": true,
      ...props,
    });
  Semantic.displayName = displayName;
  return Semantic;
}

// Acoes de particulas
export const IconParticleList = semanticIcon(ListTree, "IconParticleList");
export const IconAddParticle = semanticIcon(CirclePlus, "IconAddParticle");
export const IconReport = semanticIcon(FileText, "IconReport");
export const IconEdit = semanticIcon(Pencil, "IconEdit");
export const IconRemove = semanticIcon(Trash2, "IconRemove");
export const IconClose = semanticIcon(X, "IconClose");
export const IconSimulationTime = semanticIcon(Timer, "IconSimulationTime");

// Rotas dos graficos
export const IconCenterOfMassChart = semanticIcon(ChartScatter, "IconCenterOfMassChart");
export const IconMotionChart = semanticIcon(ChartSpline, "IconMotionChart");
export const IconProgressChart = semanticIcon(ChartColumn, "IconProgressChart");
export const IconPhaseChart = semanticIcon(Orbit, "IconPhaseChart");
export const IconEnergyChart = semanticIcon(Zap, "IconEnergyChart");

// Tema
export const IconThemeLight = semanticIcon(Sun, "IconThemeLight");
export const IconThemeDark = semanticIcon(Moon, "IconThemeDark");
export const IconThemeSystem = semanticIcon(Monitor, "IconThemeSystem");
