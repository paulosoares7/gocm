// Reproducao da simulacao: estado cinematico em qualquer instante (interpolado
// entre os passos do Verlet) e posicao de cada particula. Codigo puro, sem UI.
import type { ParticleInput } from "./centerOfMass";
import type { SimulationResult } from "./verlet";
import { decompose, Vector2 } from "./vectors";

export interface KinematicState {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  index: number; // indice fracionario em t[] (ex.: 3.4 = 40% entre t[3] e t[4])
}

type Kinematics = Pick<SimulationResult, "t" | "x" | "y" | "vx" | "vy">;

// Ultimo instante da serie (duracao da reproducao).
export function durationOf(t: number[]): number {
  return t.length > 0 ? t[t.length - 1] : 0;
}

export function clampTime(t: number[], time: number): number {
  return Math.min(Math.max(time, 0), durationOf(t));
}

// Indice fracionario de `time` em t[] (busca binaria; t crescente).
export function fractionalIndex(t: number[], time: number): number {
  const n = t.length;
  if (n === 0 || time <= t[0]) return 0;
  if (time >= t[n - 1]) return n - 1;
  let lo = 0;
  let hi = n - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (t[mid] <= time) lo = mid;
    else hi = mid;
  }
  const span = t[hi] - t[lo];
  return lo + (span > 0 ? (time - t[lo]) / span : 0);
}

// Primeiro instante da serie estritamente posterior a `time` (botao "Passo").
export function nextStepTime(t: number[], time: number): number {
  const i = Math.floor(fractionalIndex(t, time) + 1e-9);
  return t[Math.min(i + 1, t.length - 1)] ?? 0;
}

// Interpolacao de Hermite cubica entre p0 (v0) e p1 (v1) no intervalo h.
// Com aceleracao constante a trajetoria e quadratica, logo a interpolacao e exata.
function hermite(p0: number, v0: number, p1: number, v1: number, h: number, s: number) {
  const s2 = s * s;
  const s3 = s2 * s;
  return (
    (2 * s3 - 3 * s2 + 1) * p0 +
    (s3 - 2 * s2 + s) * h * v0 +
    (-2 * s3 + 3 * s2) * p1 +
    (s3 - s2) * h * v1
  );
}

// Estado do CM no instante `time`, interpolado entre os passos do Verlet.
export function sampleAt(sim: Kinematics, time: number): KinematicState {
  const { t, x, y, vx, vy } = sim;
  if (t.length === 0) return { t: 0, x: 0, y: 0, vx: 0, vy: 0, index: 0 };

  const index = fractionalIndex(t, time);
  const i = Math.min(Math.floor(index), t.length - 1);
  const j = Math.min(i + 1, t.length - 1);
  const s = index - i;
  if (i === j || s === 0) {
    return { t: t[i], x: x[i], y: y[i], vx: vx[i], vy: vy[i], index };
  }

  const h = t[j] - t[i];
  const lerp = (a: number, b: number) => a + (b - a) * s;
  return {
    t: t[i] + h * s,
    x: hermite(x[i], vx[i], x[j], vx[j], h, s),
    y: hermite(y[i], vy[i], y[j], vy[j], h, s),
    vx: lerp(vx[i], vx[j]), // v e linear em t quando a e constante
    vy: lerp(vy[i], vy[j]),
    index,
  };
}

// Posicao de cada particula (partindo do repouso, forca constante):
//   r(t) = r0 + (1/2) * (F/m) * t^2
// A media ponderada pelas massas coincide com a posicao do CM da simulacao.
export function particlesAt(particles: ParticleInput[], time: number): Vector2[] {
  return particles.map((p) => {
    const mass = Number(p.mass);
    const force = decompose(Number(p.force), Number(p.degrees));
    const k = mass > 0 ? (0.5 * time * time) / mass : 0;
    return {
      x: Number(p.positionX) + force.x * k,
      y: Number(p.positionY) + force.y * k,
    };
  });
}
