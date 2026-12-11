import { FormEvent, useContext, useState } from "react";
import { ParticulesContext } from "../types/Types";
import { useSimulation } from "./SimulationContext";
import { PRECISION } from "../engine/constants";
import { round } from "../utils/format";
import { saveJSON, STORAGE_KEYS } from "../utils/storage";

// Dados do centro de massa e tempo de simulacao (aba "Centro de massa").
export function useCenterOfMassPanel() {
  const { setInsertTimeSimulation } = useContext(ParticulesContext);

  const [timeSimulation, setTimeSimulation] = useState("");

  const { x, y, mr, fr, aCmR } = useSimulation().centerOfMass;

  function handleTimeSimulation(event: FormEvent) {
    event.preventDefault();

    setTimeSimulation("");
    const loadTimeSimulation = Number(timeSimulation);
    setInsertTimeSimulation(loadTimeSimulation);
    saveJSON(STORAGE_KEYS.TIME_SIMULATION, loadTimeSimulation);
  }

  const valueX = round(x, PRECISION.DISPLAY);
  const valueY = round(y, PRECISION.DISPLAY);
  const valueM = round(mr, PRECISION.DISPLAY);
  const valueF = round(fr, PRECISION.DISPLAY);
  const valueA = round(aCmR, PRECISION.DISPLAY);

  return {
    handleTimeSimulation,
    timeSimulation,
    setTimeSimulation,
    valueX,
    valueY,
    valueM,
    valueF,
    valueA,
  };
}
