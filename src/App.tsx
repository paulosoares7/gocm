import { BrowserRouter as Router } from "react-router-dom";
import Modal from "react-modal";

import { Dashboard } from "./components/ui/Dasboard";
import { ParticulesProvider } from "./hooks/PaticulesContext";
import { SimulationProvider } from "./hooks/SimulationContext";
import { PlaybackProvider } from "./hooks/PlaybackContext";
import { ThemeProvider } from "./hooks/ThemeContext";

import { GlobalStyle } from "./styles/global";
import { NewPartículeModal } from "./components/ui/NewParticuleModal";
import { UpdatePrompt } from "./components/ui/UpdatePrompt";

Modal.setAppElement("#root");

function App() {
  return (
    <ThemeProvider>
      <ParticulesProvider>
        <SimulationProvider>
          <PlaybackProvider>
            <Router>
              <Dashboard />
              <NewPartículeModal />
              <UpdatePrompt />
              <GlobalStyle />
            </Router>
          </PlaybackProvider>
        </SimulationProvider>
      </ParticulesProvider>
    </ThemeProvider>
  );
}

export default App;
