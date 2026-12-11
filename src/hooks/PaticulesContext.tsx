import { FormEvent, useState } from "react";
import {
  ParticulesContext,
  ParticulesProviderProps,
} from "../types/Types";
import { useActions } from "./useActions";
import { DEFAULT_DT } from "../engine/constants";
import { isParticuleFormValid, parseParticuleForm } from "../utils/particule";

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

  const [nameParticuleToEdit, setNameParticuleToEdit] = useState("");
  const [positionXToEdit, setPositionXToEdit] = useState("");
  const [positionYToEdit, setPositionYToEdit] = useState("");
  const [degreesToEdit, setDegreesToEdit] = useState("");
  const [forceToEdit, setForceToEdit] = useState("");
  const [massToEdit, setMassToEdit] = useState("");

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

    const form = {
      nameParticule: nameParticuleToEdit,
      positionX: positionXToEdit,
      positionY: positionYToEdit,
      degrees: degreesToEdit,
      force: forceToEdit,
      mass: massToEdit,
    };
    if (!isParticuleFormValid(form)) return;

    setParticules([
      ...particules,
      {
        id: currentParticule.id,
        ...parseParticuleForm(form),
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
        setNameParticuleToEdit,
        setPositionXToEdit,
        setPositionYToEdit,
        setDegreesToEdit,
        setForceToEdit,
        setMassToEdit,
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
        nameParticuleToEdit,
        positionXToEdit,
        positionYToEdit,
        degreesToEdit,
        forceToEdit,
        massToEdit,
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
