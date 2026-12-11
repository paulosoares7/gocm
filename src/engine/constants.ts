// Passo de tempo (dt) da integracao, em segundos.
export const DEFAULT_DT = 0.1;
export const DT_MIN = 0.01;
export const DT_MAX = 1;
export const DT_STEP = 0.01;

// Casas decimais usadas nos arredondamentos.
export const PRECISION = {
  CENTER_OF_MASS: 4, // somatorios do centro de massa
  STATE: 4, // posicao e velocidade a cada passo do Verlet
  TIME: 5, // tempo e energia cinetica
  DISPLAY: 3, // valores exibidos no painel lateral
} as const;
