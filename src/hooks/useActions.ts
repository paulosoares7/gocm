import { useEffect, useState } from "react";
import { Particule, ParticuleInputProps } from "../types/Types";
import { loadJSON, saveJSON, STORAGE_KEYS } from "../utils/storage";

export function useActions() {
  const [particules, setParticules] = useState<Particule[]>([]);
  const [insertTimeSimulation, setInsertTimeSimulation] = useState<number>(0);

  useEffect(() => {
    setParticules(loadJSON<Particule[]>(STORAGE_KEYS.PARTICULES, []));
    setInsertTimeSimulation(loadJSON<number>(STORAGE_KEYS.TIME_SIMULATION, 0));
  }, []);

  async function CreateNewParticule(particulesInput: ParticuleInputProps) {
    const randomColor = () => {
      const gerationColor =
        "#" +
        Math.floor(Math.random() * 0x1000000)
          .toString(16)
          .padStart(6, "0");
      return gerationColor;
    };
    const idGenerate = Math.random();

    const particule = {
      ...particulesInput,
      background: randomColor(),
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
