import { round } from "../utils/format";
import { CenterOfMass } from "./centerOfMass";
import { PRECISION } from "./constants";
import { magnitude } from "./vectors";

export interface AxisState {
  p: number; // posicao
  v: number; // velocidade
  a: number; // aceleracao
}

export interface SimulationRow {
  i: number;
  t: number;
  r: number;
  v: number;
  a: number;
  kineticEnergy: number;
}

// Todas as series tem o mesmo tamanho: o indice i corresponde ao instante t[i].
export interface SimulationResult {
  t: number[];
  x: number[]; // posicao do CM no eixo x
  y: number[]; // posicao do CM no eixo y
  vx: number[]; // velocidade do CM no eixo x
  vy: number[]; // velocidade do CM no eixo y
  r: number[]; // modulo do vetor posicao do CM: sqrt(x^2 + y^2)
  velocityV: number[]; // modulo da velocidade: sqrt(vx^2 + vy^2)
  accelerationA: number[]; // modulo da aceleracao (constante)
  newData: { x: number; y: number }[];
  tableData: SimulationRow[];
  kineticEnergy: number[]; // (1/2) * M * (vx^2 + vy^2)
}

// Velocity Verlet - forma geral (aceleracao variavel, a = F(p)/m):
//   p(t+dt) = p(t) + v(t)*dt + (1/2)*a(t)*dt^2
//   a(t+dt) = F(p(t+dt)) / m
//   v(t+dt) = v(t) + (1/2)*(a(t) + a(t+dt))*dt
//
// Versao usada aqui - aceleracao constante (a(t+dt) = a(t) = a):
//   p(t+dt) = p(t) + v(t)*dt + (1/2)*a*dt^2
//   v(t+dt) = v(t) + a*dt
export function verletStep({ p, v, a }: AxisState, dt: number) {
  return {
    p: p + v * dt + 0.5 * a * Math.pow(dt, 2),
    v: v + a * dt,
  };
}

// Ec = (1/2) * m * |v|^2, com |v|^2 = vx^2 + vy^2.
export function kineticEnergy(m: number, vx: number, vy = 0): number {
  return (m * (vx * vx + vy * vy)) / 2;
}

type SimulationInput = Pick<CenterOfMass, "x" | "y" | "aCmX" | "aCmY" | "aCmR" | "mr">;

export function runSimulation(
  cm: SimulationInput,
  dt: number,
  tMax: number
): SimulationResult {
  // Estado inicial: CM em repouso na posicao calculada.
  const t = [0];
  const x = [cm.x];
  const y = [cm.y];
  const vx = [0];
  const vy = [0];

  // Mesmo criterio de parada de antes: o ultimo instante e o primeiro >= tMax.
  for (let i = 0; t[i] < tMax; i++) {
    const nx = verletStep({ p: x[i], v: vx[i], a: cm.aCmX }, dt);
    const ny = verletStep({ p: y[i], v: vy[i], a: cm.aCmY }, dt);

    t.push(round((i + 1) * dt, PRECISION.TIME));
    x.push(round(nx.p, PRECISION.STATE));
    y.push(round(ny.p, PRECISION.STATE));
    vx.push(round(nx.v, PRECISION.STATE));
    vy.push(round(ny.v, PRECISION.STATE));
  }

  const r = x.map((xi, i) => round(magnitude(xi, y[i]), PRECISION.STATE));
  const velocityV = vx.map((vxi, i) => round(magnitude(vxi, vy[i]), PRECISION.STATE));
  const accelerationA = t.map(() => cm.aCmR);
  const energy = vx.map((vxi, i) =>
    round(kineticEnergy(cm.mr, vxi, vy[i]), PRECISION.TIME)
  );

  const newData = x.map((xi, i) => ({ x: xi, y: y[i] }));
  const tableData = t.map((ti, i) => ({
    i,
    t: ti,
    r: r[i],
    v: velocityV[i],
    a: accelerationA[i],
    kineticEnergy: energy[i],
  }));

  return {
    t,
    x,
    y,
    vx,
    vy,
    r,
    velocityV,
    accelerationA,
    newData,
    tableData,
    kineticEnergy: energy,
  };
}
