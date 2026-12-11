import { FormEvent, useState } from "react";
import {
  ParticulesContext,
  ParticulesProviderProps,
} from "../types/Types";
import { useActions } from "./useActions";
import { DEFAULT_DT } from "../engine/constants";
import {
  EMPTY_PARTICULE_FORM,
  isParticuleFormValid,
  parseParticuleForm,
} from "../utils/particule";

export function ParticulesProvider({ children }: ParticulesProviderProps) {
  const {
    CreateNewParticule,
    insertTimeSimulation,
    particules,
    setParticules,
    setInsertTimeSimulation,
  } = useActions();
  const [isParticuleModalOpen, setIsParticuleModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const [currentParticule, setCurrentParticule] = useState({
    id: 0,
    oldName: "",
    oldPositionX: 0,
    oldPositionY: 0,
    oldForce: 0,
    oldDegrees: 0,
    oldMass: 0,
    background: "",
  });

  const [editForm, setEditForm] = useState(EMPTY_PARTICULE_FORM);

  const [range, setRange] = useState<number>(DEFAULT_DT);
  const [showDisplay, setShowDisplay] = useState(false);

  function handleShowDisplay() {
    setShowDisplay(!showDisplay);
  }
  function handleOpenNewParticuleModal() {
    setIsParticuleModalOpen(true);
  }
  function handleCloseNewParticuleModal() {
    setIsParticuleModalOpen(false);
    setIsEdit(false);
  }
  function handleEditOldParticule(event: FormEvent) {
    event.preventDefault();

    if (!isParticuleFormValid(editForm)) return;

    setParticules([
      ...particules,
      {
        id: currentParticule.id,
        ...parseParticuleForm(editForm),
        background: currentParticule.background,
      },
    ]);
    handleCloseNewParticuleModal();
    setIsEdit(false);
  }

  return (
    <ParticulesContext.Provider
      value={{
        setCurrentParticule,
        setParticules,
        setEditForm,
        setInsertTimeSimulation,
        setIsEdit,
        setRange,

        handleOpenNewParticuleModal,
        handleCloseNewParticuleModal,
        handleEditOldParticule,
        handleShowDisplay,

        isEdit,
        isParticuleModalOpen,
        particules,
        editForm,
        insertTimeSimulation,

        CreateNewParticule,
        showDisplay,
        range,
        currentParticule,
      }}
    >
      {children}
    </ParticulesContext.Provider>
  );
}
