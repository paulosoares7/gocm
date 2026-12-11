import { BrowserRouter as Router } from "react-router-dom";
import Modal from "react-modal";

import { Dashboard } from "./components/ui/Dasboard";
import { Header } from "./components/ui/Header";
import { ParticulesProvider } from "./hooks/PaticulesContext";
import { SimulationProvider } from "./hooks/SimulationContext";
import { ThemeProvider } from "./hooks/ThemeContext";

import { GlobalStyle } from "./styles/global";
import { NewPartículeModal } from "./components/ui/NewParticuleModal";
import { AsideModal } from "./components/ui/AsideModal";

Modal.setAppElement("#root");

function App() {
  return (
    <ThemeProvider>
      <ParticulesProvider>
        <SimulationProvider>
          <Router>
            <Header />
            <Dashboard />
            <NewPartículeModal />
            <AsideModal />
            <GlobalStyle />
          </Router>
        </SimulationProvider>
      </ParticulesProvider>
    </ThemeProvider>
  );
}

export default App;
