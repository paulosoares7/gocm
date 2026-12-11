import type { Particule, ParticuleInputProps } from "../types/Types";

// Campos do formulario de particula, como digitados (texto).
export interface ParticuleForm {
  nameParticule: string;
  positionX: string;
  positionY: string;
  degrees: string;
  force: string;
  mass: string;
}

export const EMPTY_PARTICULE_FORM: ParticuleForm = {
  nameParticule: "",
  positionX: "",
  positionY: "",
  degrees: "",
  force: "",
  mass: "",
};

// Particula -> campos do formulario (texto), usado na edicao inline.
export function particuleToForm(p: Particule): ParticuleForm {
  return {
    nameParticule: p.nameParticule,
    positionX: `${p.positionX}`,
    positionY: `${p.positionY}`,
    degrees: `${p.degrees}`,
    force: `${p.force}`,
    mass: `${p.mass}`,
  };
}

// Valido quando nenhum campo esta vazio.
export function isParticuleFormValid(form: ParticuleForm): boolean {
  return (
    form.nameParticule !== "" &&
    form.positionX !== "" &&
    form.positionY !== "" &&
    form.degrees !== "" &&
    form.force !== "" &&
    form.mass !== ""
  );
}

// Converte os campos numericos de texto para Number.
export function parseParticuleForm(form: ParticuleForm): ParticuleInputProps {
  return {
    nameParticule: form.nameParticule,
    positionX: Number(form.positionX),
    positionY: Number(form.positionY),
    degrees: Number(form.degrees),
    force: Number(form.force),
    mass: Number(form.mass),
  };
}
