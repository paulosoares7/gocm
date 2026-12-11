import { FormEvent, useContext, useState } from "react";
import { ParticulesContext } from "../types/Types";
import {
  EMPTY_PARTICULE_FORM,
  isParticuleFormValid,
  parseParticuleForm,
} from "../utils/particule";

export function useNewParticuleModalActions() {
  const { handleCloseNewParticuleModal, CreateNewParticule } =
    useContext(ParticulesContext);

  const [createForm, setCreateForm] = useState(EMPTY_PARTICULE_FORM);

  async function handleCreateNewParticule(event: FormEvent) {
    event.preventDefault();
    if (!isParticuleFormValid(createForm)) return;

    await CreateNewParticule(parseParticuleForm(createForm));
    handleCloseNewParticuleModal();
    setCreateForm(EMPTY_PARTICULE_FORM);
  }

  return {
    createForm,
    setCreateForm,
    handleCreateNewParticule,
  };
}
