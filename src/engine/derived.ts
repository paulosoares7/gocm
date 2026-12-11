// Grandezas derivadas da simulacao: trabalho, energia por eixo, momento,
// integrais e derivadas numericas. Codigo puro, sem UI.
import type { ParticleInput } from "./centerOfMass";
import { decompose, magnitude } from "./vectors";

/* ---------- Calculo numerico ---------- */

// Integral de f(t) pela regra do trapezio entre os indices `from` e `to`.
// Com from > to o resultado troca de sinal (integral orientada).
export function integrate(
  t: number[],
  f: number[],
  from: number,
  to: number
): number {
  const start = Math.min(from, to);
  const end = Math.max(from, to);
  let area = 0;
  for (let i = start; i < end; i++) {
    area += ((f[i] + f[i + 1]) / 2) * (t[i + 1] - t[i]);
  }
  return from <= to ? area : -area;
}

// Integral acumulada: resultado[i] = integral de t[0] ate t[i].
export function cumulativeIntegral(t: number[], f: number[]): number[] {
  const result = t.length > 0 ? [0] : [];
  for (let i = 1; i < t.length; i++) {
    result.push(result[i - 1] + ((f[i - 1] + f[i]) / 2) * (t[i] - t[i - 1]));
  }
  return result;
}

// Derivada df/dt no indice i: diferenca central no interior,
// diferencas progressiva/regressiva nas extremidades.
export function derivativeAt(t: number[], f: number[], i: number): number {
  const n = t.length;
  if (n < 2) return 0;
  const a = Math.max(0, i - 1);
  const b = Math.min(n - 1, i + 1);
  const dt = t[b] - t[a];
  return dt === 0 ? 0 : (f[b] - f[a]) / dt;
}

/* ---------- Energia, trabalho e momento ---------- */

// Ec de um eixo: (1/2) * M * v^2.
export function axisKineticEnergy(mass: number, v: number[]): number[] {
  return v.map((vi) => (mass * vi * vi) / 2);
}

// Trabalho da forca resultante (constante): W(t) = Fx*(x - x0) + Fy*(y - y0).
// Pelo teorema trabalho-energia, W(t) = Ec(t) - Ec(0).
export function work(
  fx: number,
  fy: number,
  x: number[],
  y: number[]
): number[] {
  return x.map((xi, i) => fx * (xi - x[0]) + fy * (y[i] - y[0]));
}

// Momento linear de um eixo: p = M * v.
export function linearMomentum(mass: number, v: number[]): number[] {
  return v.map((vi) => mass * vi);
}

// Modulo do momento linear: |p| = M * sqrt(vx^2 + vy^2).
export function momentumMagnitude(mass: number, vx: number[], vy: number[]): number[] {
  return vx.map((vxi, i) => mass * magnitude(vxi, vy[i]));
}

// Modulo do impulso acumulado da resultante: |J(t)| = |integral de F dt| de 0 a t.
// Teorema do impulso: J = Δp (com o CM partindo do repouso, |J| = |p|).
export function impulse(fx: number, fy: number, t: number[]): number[] {
  const jx = cumulativeIntegral(t, t.map(() => fx));
  const jy = cumulativeIntegral(t, t.map(() => fy));
  return jx.map((jxi, i) => magnitude(jxi, jy[i]));
}

/* ---------- Vetores das particulas ---------- */

export interface ForceVector {
  x: number; // ponto de aplicacao
  y: number;
  fx: number; // componentes da forca
  fy: number;
  magnitude: number;
}

// Forca aplicada em cada particula, decomposta em x e y.
export function particleForces(particles: ParticleInput[]): ForceVector[] {
  return particles.map((p) => {
    const force = decompose(Number(p.force), Number(p.degrees));
    return {
      x: Number(p.positionX),
      y: Number(p.positionY),
      fx: force.x,
      fy: force.y,
      magnitude: magnitude(force.x, force.y),
    };
  });
}
