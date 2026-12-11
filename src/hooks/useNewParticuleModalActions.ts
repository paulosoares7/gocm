import { FormEvent, useContext, useState } from "react";
import { ParticulesContext } from "../types/Types";
import {
  isParticuleFormValid,
  parseParticuleForm,
  toParticule,
} from "../utils/particule";

export function useNewParticuleModalActions() {
  const {
    handleCloseNewParticuleModal,
    currentParticule,
    CreateNewParticule,
    setParticules,
    particules,
    setIsEdit,
  } = useContext(ParticulesContext);

  const [nameParticule, setNameParticule] = useState("");
  const [positionX, setPositionX] = useState("");
  const [positionY, setPositionY] = useState("");
  const [degrees, setDegrees] = useState("");
  const [force, setForce] = useState("");
  const [mass, setMass] = useState("");

  async function handleCreateNewParticule(event: FormEvent) {
    event.preventDefault();

    const form = { nameParticule, positionX, positionY, degrees, force, mass };
    if (!isParticuleFormValid(form)) return;

    await CreateNewParticule(parseParticuleForm(form));
    handleCloseNewParticuleModal();
    setNameParticule("");
    setPositionX("");
    setPositionY("");
    setDegrees("");
    setForce("");
    setMass("");
  }

  function handleCancelEdit() {
    setParticules([...particules, toParticule(currentParticule)]);

    handleCloseNewParticuleModal();
    setIsEdit(false);
  }

  return {
    handleCancelEdit,
    handleCreateNewParticule,
    nameParticule,
    setNameParticule,
    positionX,
    setPositionX,
    positionY,
    setPositionY,
    degrees,
    setDegrees,
    force,
    setForce,
    mass,
    setMass,
  };
}
