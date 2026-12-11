import { useEffect, useState } from "react";
import { Particule, ParticuleInputProps } from "../types/Types";
import { loadJSON, saveJSON, STORAGE_KEYS } from "../utils/storage";
import { pickParticleColor } from "../styles/chartTokens";

export function useActions() {
  const [particules, setParticules] = useState<Particule[]>([]);
  const [insertTimeSimulation, setInsertTimeSimulation] = useState<number>(0);

  useEffect(() => {
    setParticules(loadJSON<Particule[]>(STORAGE_KEYS.PARTICULES, []));
    setInsertTimeSimulation(loadJSON<number>(STORAGE_KEYS.TIME_SIMULATION, 0));
  }, []);

  async function CreateNewParticule(particulesInput: ParticuleInputProps) {
    const idGenerate = Math.random();

    const particule = {
      ...particulesInput,
      background: pickParticleColor(),
      id: idGenerate,
    };

    const uptadeParticules = [...particules, particule];

    setParticules(uptadeParticules);

    saveJSON(STORAGE_KEYS.PARTICULES, uptadeParticules);
  }

  return {
    CreateNewParticule,
    insertTimeSimulation,
    setInsertTimeSimulation,
    setParticules,
    particules,
  };
}
