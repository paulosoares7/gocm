// Chaves usadas no localStorage.
export const STORAGE_KEYS = {
  PARTICULES: "particules",
  TIME_SIMULATION: "timeSimulation",
  THEME: "theme",
  VECTORS: "vectorVisibility",
  GHOST: "ghostTrajectory",
} as const;

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

// Le e converte o JSON salvo; usa `fallback` quando a chave nao existe (ou guarda null).
export function loadJSON<T>(key: StorageKey, fallback: T): T {
  const stored = JSON.parse(localStorage.getItem(key) as string);
  return stored !== null ? stored : fallback;
}

export function saveJSON<T>(key: StorageKey, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}
