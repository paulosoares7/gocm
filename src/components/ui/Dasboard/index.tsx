import { Main, Shell } from "./styles";
import MainRoutes from "../../../routes/routes";
import { Header } from "../Header";
import { BottomNav } from "../BottomNav";
import { ParticleDrawer } from "../ParticleDrawer";
import { PlaybackBar } from "../PlaybackBar";

// Estrutura da pagina: header, barra de reproducao, area dos graficos, painel de particulas e navegacao inferior.
export function Dashboard() {
  return (
    <Shell>
      <Header />
      <PlaybackBar />
      <Main>
        <MainRoutes />
      </Main>
      <ParticleDrawer />
      <BottomNav />
    </Shell>
  );
}
