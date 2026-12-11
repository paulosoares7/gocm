import { createContext, FormEvent, ReactNode } from "react";
import type { ParticuleForm } from "../utils/particule";

export interface ParticulesProviderProps {
  children: ReactNode;
}

export const ParticulesContext = createContext<ParticulesContextData>(
  {} as ParticulesContextData
);

export interface Particule {
  id: number;
  nameParticule: string;
  positionX: number;
  positionY: number;
  degrees: number;
  mass: number;
  force: number;
  background: string;
}
export interface LoadDataToEdit {
  id: number;
  oldName: string;
  oldPositionX: number;
  oldPositionY: number;
  oldForce: number;
  oldDegrees: number;
  oldMass: number;
  background: string;
}
export type ParticuleInputProps = Omit<Particule, "id" | "background">;

export interface ParticulesContextData {
  setParticules: React.Dispatch<React.SetStateAction<Particule[]>>;
  setEditForm: React.Dispatch<React.SetStateAction<ParticuleForm>>;
  setIsEdit: React.Dispatch<React.SetStateAction<boolean>>;
  setInsertTimeSimulation: React.Dispatch<React.SetStateAction<number>>;
  setRange: React.Dispatch<React.SetStateAction<number>>;
  setCurrentParticule: React.Dispatch<React.SetStateAction<LoadDataToEdit>>;

  CreateNewParticule: (particule: ParticuleInputProps) => Promise<void>;
  handleOpenNewParticuleModal: () => void;
  handleCloseNewParticuleModal: () => void;
  handleShowDisplay: () => void;

  isParticuleModalOpen: boolean;
  showDisplay: boolean;

  particules: Particule[];
  editForm: ParticuleForm; // campos da particula em edicao
  currentParticule: LoadDataToEdit;

  isEdit: boolean;

  insertTimeSimulation: number;
  range: number;
  handleEditOldParticule(event: FormEvent): void;
}
