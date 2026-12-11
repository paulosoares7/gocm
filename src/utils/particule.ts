import type {
  LoadDataToEdit,
  Particule,
  ParticuleInputProps,
} from "../types/Types";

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

// Dados salvos para edicao -> campos do formulario (texto).
export function toParticuleForm(data: LoadDataToEdit): ParticuleForm {
  return {
    nameParticule: data.oldName,
    positionX: `${data.oldPositionX}`,
    positionY: `${data.oldPositionY}`,
    degrees: `${data.oldDegrees}`,
    force: `${data.oldForce}`,
    mass: `${data.oldMass}`,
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

// Dados salvos para edicao -> particula (usado ao cancelar a edicao).
export function toParticule(data: LoadDataToEdit): Particule {
  return {
    id: data.id,
    nameParticule: data.oldName,
    positionX: data.oldPositionX,
    positionY: data.oldPositionY,
    force: data.oldForce,
    degrees: data.oldDegrees,
    mass: data.oldMass,
    background: data.background,
  };
}

// Particula -> dados salvos para edicao.
export function fromParticule(particule?: Particule): LoadDataToEdit {
  return {
    id: Number(particule?.id),
    oldName: particule?.nameParticule as string,
    oldPositionX: Number(particule?.positionX),
    oldPositionY: Number(particule?.positionY),
    oldForce: Number(particule?.force),
    oldDegrees: Number(particule?.degrees),
    oldMass: Number(particule?.mass),
    background: String(particule?.background),
  };
}
