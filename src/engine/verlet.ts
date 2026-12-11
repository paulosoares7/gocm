import { round } from "../utils/format";
import { CenterOfMass } from "./centerOfMass";
import { PRECISION } from "./constants";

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

export interface SimulationResult {
  t: number[];
  r: number[];
  velocityV: number[];
  accelerationA: number[];
  newData: { x: number; y: number }[];
  tableData: SimulationRow[];
  kineticEnergy: number[];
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

export function kineticEnergy(m: number, v: number): number {
  return (m * Math.pow(v, 2)) / 2;
}

type SimulationInput = Pick<CenterOfMass, "x" | "y" | "aCmX" | "aCmY" | "aCmR" | "mr">;

export function runSimulation(
  cm: SimulationInput,
  dt: number,
  tMax: number
): SimulationResult {
  const x = [cm.x];
  const y = [cm.y];
  const vx = [0];
  const vy = [0];
  const energy = [0];
  const t = [0];
  const r = [cm.aCmR]; // modulo do vetor posicao (parte do valor de aCmR, como antes)
  const velocityV = [0];
  const accelerationA = [cm.aCmR];

  for (let i = 0; t[t.length - 1] < tMax; i++) {
    t.push(round(i * dt, PRECISION.TIME));

    const nx = verletStep({ p: x[i], v: vx[i], a: cm.aCmX }, dt);
    const ny = verletStep({ p: y[i], v: vy[i], a: cm.aCmY }, dt);
    const nr = verletStep({ p: r[i], v: velocityV[i], a: accelerationA[i] }, dt);

    x.push(round(nx.p, PRECISION.STATE));
    y.push(round(ny.p, PRECISION.STATE));
    r.push(round(nr.p, PRECISION.STATE));

    vx.push(round(nx.v, PRECISION.STATE));
    vy.push(round(ny.v, PRECISION.STATE));
    velocityV.push(round(nr.v, PRECISION.STATE));

    accelerationA.push(accelerationA[i]);

    // REVISAR: usa apenas vx (ignora vy). Mantido para preservar os resultados atuais.
    energy.push(round(kineticEnergy(cm.mr, vx[i]), PRECISION.TIME));
  }

  t.shift();
  r.shift();
  accelerationA.shift();

  velocityV.pop();
  vx.pop();
  vy.pop();

  const newData = x.map((xi, i) => ({ x: xi, y: y[i] }));
  const tableData = t.map((ti, i) => ({
    i,
    t: ti,
    r: r[i],
    v: velocityV[i],
    a: accelerationA[i],
    kineticEnergy: energy[i],
  }));

  return { tableData, t, r, velocityV, accelerationA, newData, kineticEnergy: energy };
}
