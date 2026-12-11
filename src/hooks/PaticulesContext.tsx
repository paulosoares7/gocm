import { useCallback, useState } from "react";
import {
  ParticulesContext,
  ParticulesProviderProps,
} from "../types/Types";
import { useActions } from "./useActions";
import { DEFAULT_DT } from "../engine/constants";

export function ParticulesProvider({ children }: ParticulesProviderProps) {
  const {
    CreateNewParticule,
    insertTimeSimulation,
    particules,
    setParticules,
    setInsertTimeSimulation,
  } = useActions();
  const [isParticuleModalOpen, setIsParticuleModalOpen] = useState(false);
  const [range, setRange] = useState<number>(DEFAULT_DT);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = useCallback(() => setIsDrawerOpen((open) => !open), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  function handleOpenNewParticuleModal() {
    setIsParticuleModalOpen(true);
  }
  function handleCloseNewParticuleModal() {
    setIsParticuleModalOpen(false);
  }

  return (
    <ParticulesContext.Provider
      value={{
        setParticules,
        setInsertTimeSimulation,
        setRange,

        handleOpenNewParticuleModal,
        handleCloseNewParticuleModal,

        isDrawerOpen,
        toggleDrawer,
        closeDrawer,

        isParticuleModalOpen,
        particules,
        insertTimeSimulation,

        CreateNewParticule,
        range,
      }}
    >
      {children}
    </ParticulesContext.Provider>
  );
}
