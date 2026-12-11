import { ComponentType, useContext } from "react";
import { NavLink } from "react-router-dom";

import { Container, Content, Divider } from "./styles";
import { useGeneratePDF } from "../../../hooks/useGeneratePDF";
import { ParticulesContext } from "../../../types/Types";
import { IconButton } from "../IconButton";
import { ThemeToggle } from "../ThemeToggle";
import {
  IconAddParticle,
  IconCenterOfMassChart,
  IconEnergyChart,
  IconMotionChart,
  IconParticleList,
  IconPhaseChart,
  IconProgressChart,
  IconProps,
  IconReport,
} from "../Icon";

import logoImage from "../../../assets/GO.svg";

const ROUTES: { to: string; label: string; Icon: ComponentType<IconProps> }[] = [
  { to: "/", label: "Centro de massa", Icon: IconCenterOfMassChart },
  { to: "/secondChart", label: "Movimento", Icon: IconMotionChart },
  { to: "/progress", label: "Progresso", Icon: IconProgressChart },
  { to: "/phase", label: "Espaço de fase", Icon: IconPhaseChart },
  { to: "/energy", label: "Energia", Icon: IconEnergyChart },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "active" : "";

export function Header() {
  const { particules, handleShowDisplay, handleOpenNewParticuleModal } =
    useContext(ParticulesContext);
  const { PDFGenerate } = useGeneratePDF();

  const listLabel = `Lista de partículas (${particules.length})`;

  return (
    <Container>
      <Content>
        <img src={logoImage} alt="GO-CM" />
        <nav aria-label="Gráficos">
          {ROUTES.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              className={navLinkClass}
              to={to}
              title={label}
              aria-label={label}
            >
              <Icon />
            </NavLink>
          ))}
        </nav>
        <div className="actions" role="toolbar" aria-label="Ações de partículas">
          <IconButton
            variant="outlined"
            className="withBadge"
            aria-label={listLabel}
            title={listLabel}
            onClick={handleShowDisplay}
          >
            <IconParticleList />
            <span className="badge" aria-hidden="true">
              {particules.length}
            </span>
          </IconButton>
          <IconButton
            variant="outlined"
            className="primaryAction"
            aria-label="Adicionar partícula"
            title="Adicionar partícula"
            onClick={handleOpenNewParticuleModal}
          >
            <IconAddParticle />
          </IconButton>
          <IconButton
            variant="outlined"
            aria-label="Gerar relatório PDF"
            title="Gerar relatório PDF"
            onClick={PDFGenerate}
          >
            <IconReport />
          </IconButton>
          <Divider aria-hidden="true" />
          <ThemeToggle />
        </div>
      </Content>
    </Container>
  );
}
