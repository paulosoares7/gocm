import { useCallback, useState } from "react";
import { useSimulation } from "./SimulationContext";
import { loadJSON, saveJSON, STORAGE_KEYS } from "../utils/storage";
import type { Point } from "../utils/isometric";

// Trajetoria fantasma: a trajetoria atual do CM salva como referencia
// (localStorage) para comparar com uma nova configuracao.
export function useGhostTrajectory() {
  const { newData } = useSimulation().simulation;
  const [ghost, setGhost] = useState<Point[]>(() =>
    loadJSON<Point[]>(STORAGE_KEYS.GHOST, [])
  );

  const saveReference = useCallback(() => {
    setGhost(newData);
    saveJSON(STORAGE_KEYS.GHOST, newData);
  }, [newData]);

  const clearReference = useCallback(() => {
    setGhost([]);
    saveJSON(STORAGE_KEYS.GHOST, []);
  }, []);

  return { ghost, hasGhost: ghost.length > 0, saveReference, clearReference };
}

export type GhostTrajectory = ReturnType<typeof useGhostTrajectory>;
