import { computeCenterOfMass } from "./centerOfMass";
import {
  axisKineticEnergy,
  cumulativeIntegral,
  derivativeAt,
  integrate,
  linearMomentum,
  particleForces,
  work,
} from "./derived";
import { runSimulation } from "./verlet";
import { angleDeg } from "./vectors";

describe("calculo numerico", () => {
  const t = [0, 1, 2, 3];
  const f = t.map((ti) => 2 * ti); // f(t) = 2t

  it("integra pela regra do trapezio (com sinal)", () => {
    expect(integrate(t, f, 0, 3)).toBeCloseTo(9);
    expect(integrate(t, f, 3, 0)).toBeCloseTo(-9);
    expect(cumulativeIntegral(t, f)).toEqual([0, 1, 4, 9]);
  });

  it("deriva por diferencas finitas", () => {
    expect(derivativeAt(t, f, 0)).toBeCloseTo(2);
    expect(derivativeAt(t, f, 2)).toBeCloseTo(2);
    expect(derivativeAt(t, f, 3)).toBeCloseTo(2);
  });
});

describe("energia, trabalho e momento", () => {
  it("calcula Ec por eixo e momento", () => {
    expect(axisKineticEnergy(2, [3])).toEqual([9]);
    expect(linearMomentum(2, [3])).toEqual([6]);
  });

  it("satisfaz o teorema trabalho-energia (W = ΔEc)", () => {
    const cm = computeCenterOfMass([
      { positionX: 0, positionY: 0, mass: 2, force: 10, degrees: 30 },
      { positionX: 4, positionY: 1, mass: 3, force: 5, degrees: 120 },
    ]);
    const sim = runSimulation(cm, 0.1, 2);
    const w = work(cm.fx, cm.fy, sim.x, sim.y);
    const last = sim.t.length - 1;
    expect(w[last]).toBeCloseTo(sim.kineticEnergy[last] - sim.kineticEnergy[0], 1);
  });

  it("decompoe a forca de cada particula", () => {
    const [f] = particleForces([{ positionX: 1, positionY: 2, mass: 1, force: 10, degrees: 90 }]);
    expect(f.x).toBe(1);
    expect(f.fx).toBeCloseTo(0);
    expect(f.fy).toBeCloseTo(10);
    expect(f.magnitude).toBeCloseTo(10);
  });
});

describe("angleDeg", () => {
  it("mede a inclinacao em relacao a +x, entre 0 e 360 graus", () => {
    expect(angleDeg(1, 0)).toBeCloseTo(0);
    expect(angleDeg(1, 1)).toBeCloseTo(45);
    expect(angleDeg(-1, 0)).toBeCloseTo(180);
    expect(angleDeg(0, -1)).toBeCloseTo(270);
  });
});
