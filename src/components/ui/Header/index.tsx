import { NavLink } from "react-router-dom";
import {
  AiOutlineDotChart,
  AiOutlineLineChart,
  AiOutlineBarChart,
  AiFillPlusCircle,
  AiFillFilePdf,
} from "react-icons/ai";

import { Container, Content } from "./styles";
import { useGeneratePDF } from "../../../hooks/useGeneratePDF";
import { useContext } from "react";
import { ParticulesContext } from "../../../types/Types";
import { IconButton } from "../IconButton";
import { ThemeToggle } from "../ThemeToggle";

import logoImage from "../../../assets/GO.svg";

const ROUTES = [
  { to: "/", icon: <AiOutlineDotChart /> },
  { to: "/secondChart", icon: <AiOutlineLineChart /> },
  { to: "/progress", icon: <AiOutlineBarChart /> },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "active" : "";

export function Header() {
  const { handleOpenNewParticuleModal } = useContext(ParticulesContext);
  const { PDFGenerate } = useGeneratePDF();

  return (
    <Container>
      <Content>
        <img src={logoImage} alt="GO-CM" />
        <nav>
          {ROUTES.map(({ to, icon }) => (
            <NavLink key={to} className={navLinkClass} to={to}>
              {icon}
            </NavLink>
          ))}
        </nav>
        <div className="actions">
          <ThemeToggle />
          <div className="svgBox">
            <IconButton aria-label="Nova partícula" onClick={handleOpenNewParticuleModal}>
              <AiFillPlusCircle />
            </IconButton>
            <IconButton aria-label="Gerar PDF" onClick={PDFGenerate}>
              <AiFillFilePdf />
            </IconButton>
          </div>
        </div>
      </Content>
    </Container>
  );
}
