import { Routes, Route } from "react-router-dom";
import { FirstChart } from "../components/canvas/FirstChart";
import { Progress } from "../components/canvas/Progess";
import { SecondChart } from "../components/canvas/SecondChart";
import { PhaseChart } from "../components/canvas/PhaseChart";
import { EnergyCharts } from "../components/canvas/EnergyCharts";
import { SimulationScene } from "../components/canvas/SimulationScene";

export default function MainRoutes() {
  return (
    <Routes>
      <Route path="/" element={<FirstChart />} />
      <Route path="/scene" element={<SimulationScene />} />
      <Route path="/secondChart" element={<SecondChart />} />
      <Route path="/progress" element={<Progress />} />
      <Route path="/phase" element={<PhaseChart />} />
      <Route path="/energy" element={<EnergyCharts />} />
    </Routes>
  );
}
