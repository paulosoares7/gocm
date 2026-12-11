import { FormEvent, useContext, useState } from "react";
import { Particule, ParticulesContext } from "../types/Types";
import {
  EMPTY_PARTICULE_FORM,
  isParticuleFormValid,
  parseParticuleForm,
  particuleToForm,
} from "../utils/particule";
import { saveJSON, STORAGE_KEYS } from "../utils/storage";

// Lista de particulas com edicao inline (um cartao em edicao por vez).
export function useParticleList() {
  const { particules, setParticules } = useContext(ParticulesContext);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_PARTICULE_FORM);

  function persist(next: Particule[]) {
    setParticules(next);
    saveJSON(STORAGE_KEYS.PARTICULES, next);
  }

  function removeParticule(id: number) {
    persist(particules.filter((particule) => particule.id !== id));
    if (editingId === id) setEditingId(null);
  }

  function startEdit(particule: Particule) {
    setForm(particuleToForm(particule));
    setEditingId(particule.id);
  }

  function cancelEdit() {
    setEditingId(null);
  }

  function saveEdit(event: FormEvent) {
    event.preventDefault();
    if (editingId === null || !isParticuleFormValid(form)) return;

    const values = parseParticuleForm(form);
    persist(
      particules.map((particule) =>
        particule.id === editingId ? { ...particule, ...values } : particule
      )
    );
    setEditingId(null);
  }

  return {
    particules,
    editingId,
    form,
    setForm,
    startEdit,
    cancelEdit,
    saveEdit,
    removeParticule,
  };
}
