import { FormEvent, useContext, useState } from "react";
import { ParticulesContext } from "../types/Types";
import {
  EMPTY_PARTICULE_FORM,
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

  const [createForm, setCreateForm] = useState(EMPTY_PARTICULE_FORM);

  async function handleCreateNewParticule(event: FormEvent) {
    event.preventDefault();
    if (!isParticuleFormValid(createForm)) return;

    await CreateNewParticule(parseParticuleForm(createForm));
    handleCloseNewParticuleModal();
    setCreateForm(EMPTY_PARTICULE_FORM);
  }

  function handleCancelEdit() {
    setParticules([...particules, toParticule(currentParticule)]);

    handleCloseNewParticuleModal();
    setIsEdit(false);
  }

  return {
    createForm,
    setCreateForm,
    handleCreateNewParticule,
    handleCancelEdit,
  };
}
