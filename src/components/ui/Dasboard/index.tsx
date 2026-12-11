import { GiHamburgerMenu } from "react-icons/gi";

import { Container, ContentArticle, MenuButton } from "./styles";
import MainRoutes from "../../../routes/routes";
import { useContext } from "react";
import { ParticulesContext } from "../../../types/Types";

export function Dashboard() {
  const { handleShowDisplay } = useContext(ParticulesContext);
  return (
    <Container>
      <MenuButton onClick={handleShowDisplay}>
        <GiHamburgerMenu />
      </MenuButton>
      <ContentArticle>
        <MainRoutes />
      </ContentArticle>
    </Container>
  );
}
