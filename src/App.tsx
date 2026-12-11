import { BrowserRouter as Router } from "react-router-dom";
import Modal from "react-modal";

import { Dashboard } from "./components/ui/Dasboard";
import { Header } from "./components/ui/Header";
import { ParticulesProvider } from "./hooks/PaticulesContext";

import { GlobalStyle } from "./styles/global";
import { NewPartículeModal } from "./components/ui/NewParticuleModal";
import { AsideModal } from "./components/ui/AsideModal";

Modal.setAppElement("#root");

function App() {
  return (
    <ParticulesProvider>
      <Router>
        <Header />
        <Dashboard />
        <NewPartículeModal />
        <AsideModal />
        <GlobalStyle />
      </Router>
    </ParticulesProvider>
  );
}

export default App;
