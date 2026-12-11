import { Main, Shell } from "./styles";
import MainRoutes from "../../../routes/routes";
import { Header } from "../Header";
import { BottomNav } from "../BottomNav";
import { ParticleDrawer } from "../ParticleDrawer";

// Estrutura da pagina: header, area dos graficos, painel de particulas e navegacao inferior.
export function Dashboard() {
  return (
    <Shell>
      <Header />
      <Main>
        <MainRoutes />
      </Main>
      <ParticleDrawer />
      <BottomNav />
    </Shell>
  );
}
