import { useContext } from "react";
import { ParticulesContext } from "../types/Types";
import { fromParticule } from "../utils/particule";
import { saveJSON, STORAGE_KEYS } from "../utils/storage";

export function useParticuleTable() {
  const {
    particules,
    setParticules,
    setNameParticuleToEdit,
    setPositionXToEdit,
    setPositionYToEdit,
    setForceToEdit,
    setDegreesToEdit,
    setMassToEdit,
    setIsEdit,
    handleShowDisplay,
    handleOpenNewParticuleModal,
    setCurrentParticule,
  } = useContext(ParticulesContext);

  function removeParticule(id: number) {
    const removeParticule = particules.filter(
      (particule) => particule.id !== id
    );

    setParticules(removeParticule);
    saveJSON(STORAGE_KEYS.PARTICULES, removeParticule);
  }
  function editParticule(id: number) {
    const particuleToEdit = particules.find((particule) => particule.id === id);

    const loadDataToEdit = fromParticule(particuleToEdit);

    setNameParticuleToEdit(loadDataToEdit.oldName);
    setPositionXToEdit(`${loadDataToEdit.oldPositionX}`);
    setPositionYToEdit(`${loadDataToEdit.oldPositionY}`);
    setForceToEdit(`${loadDataToEdit.oldForce}`);
    setDegreesToEdit(`${loadDataToEdit.oldDegrees}`);
    setMassToEdit(`${loadDataToEdit.oldMass}`);

    removeParticule(id);
    setIsEdit(true);
    handleShowDisplay();
    handleOpenNewParticuleModal();

    setCurrentParticule(loadDataToEdit);

    return loadDataToEdit;
  }

  return {
    editParticule,
    removeParticule,
  };
}
