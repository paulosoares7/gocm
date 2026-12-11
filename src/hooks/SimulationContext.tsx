import { createContext, ReactNode, useContext, useMemo } from "react";
import { ParticulesContext } from "../types/Types";
import { CenterOfMass, computeCenterOfMass } from "../engine/centerOfMass";
import { runSimulation, SimulationResult } from "../engine/verlet";

interface SimulationContextData {
  centerOfMass: CenterOfMass;
  simulation: SimulationResult;
}

const SimulationContext = createContext<SimulationContextData>(
  {} as SimulationContextData
);

// Calcula centro de massa e Verlet uma unica vez por mudanca de entrada
// (particulas, dt ou tempo total) e compartilha com todos os consumidores.
export function SimulationProvider({ children }: { children: ReactNode }) {
  const { particules, range, insertTimeSimulation } =
    useContext(ParticulesContext);

  const value = useMemo(() => {
    const centerOfMass = computeCenterOfMass(particules);
    const simulation = runSimulation(centerOfMass, range, insertTimeSimulation);
    return { centerOfMass, simulation };
  }, [particules, range, insertTimeSimulation]);

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  return useContext(SimulationContext);
}
