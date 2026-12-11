import { createContext, ReactNode } from "react";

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
export type ParticuleInputProps = Omit<Particule, "id" | "background">;

export interface ParticulesContextData {
  setParticules: React.Dispatch<React.SetStateAction<Particule[]>>;
  setInsertTimeSimulation: React.Dispatch<React.SetStateAction<number>>;
  setRange: React.Dispatch<React.SetStateAction<number>>;

  CreateNewParticule: (particule: ParticuleInputProps) => Promise<void>;
  handleOpenNewParticuleModal: () => void;
  handleCloseNewParticuleModal: () => void;

  // Painel lateral de particulas (drawer / bottom sheet)
  isDrawerOpen: boolean;
  toggleDrawer: () => void;
  closeDrawer: () => void;

  isParticuleModalOpen: boolean;
  particules: Particule[];

  insertTimeSimulation: number;
  range: number;
}
