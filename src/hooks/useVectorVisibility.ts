import { useCallback, useEffect, useState } from "react";
import { loadJSON, saveJSON, STORAGE_KEYS } from "../utils/storage";

export type VectorKind = "forces" | "resultant" | "acceleration" | "polygon";
export type VectorVisibility = Record<VectorKind, boolean>;

const DEFAULT_VISIBILITY: VectorVisibility = {
  forces: true,
  resultant: true,
  acceleration: false,
  polygon: true, // mini-painel do poligono de forcas
};

// Quais vetores aparecem no grafico do CM (persistido no localStorage).
export function useVectorVisibility() {
  const [visibility, setVisibility] = useState<VectorVisibility>(() => ({
    ...DEFAULT_VISIBILITY,
    ...loadJSON<Partial<VectorVisibility>>(STORAGE_KEYS.VECTORS, {}),
  }));

  useEffect(() => {
    saveJSON(STORAGE_KEYS.VECTORS, visibility);
  }, [visibility]);

  const toggle = useCallback((kind: VectorKind) => {
    setVisibility((current) => ({ ...current, [kind]: !current[kind] }));
  }, []);

  return { visibility, toggle };
}
