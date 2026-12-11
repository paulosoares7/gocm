import { runSimulation, kineticEnergy } from "./verlet";

describe("runSimulation", () => {
  const cm = { x: 3, y: 4, aCmX: 3, aCmY: 4, aCmR: 5, mr: 2 };
  const sim = runSimulation(cm, 0.1, 1);

  it("alinha todas as series com t", () => {
    const n = sim.t.length;
    [sim.x, sim.y, sim.vx, sim.vy, sim.r, sim.velocityV, sim.accelerationA, sim.kineticEnergy, sim.newData, sim.tableData]
      .forEach((s) => expect(s).toHaveLength(n));
    expect(sim.t[0]).toBe(0);
    expect(sim.t[n - 1]).toBeGreaterThanOrEqual(1);
  });

  it("inicia r com o modulo da posicao do CM", () => {
    expect(sim.r[0]).toBe(5);
    expect(sim.velocityV[0]).toBe(0);
    expect(sim.kineticEnergy[0]).toBe(0);
  });

  it("usa vx e vy na energia cinetica", () => {
    expect(kineticEnergy(2, 3, 4)).toBe(25);
    const i = sim.t.length - 1;
    const t = sim.t[i];
    expect(sim.vx[i]).toBeCloseTo(3 * t, 3);
    expect(sim.vy[i]).toBeCloseTo(4 * t, 3);
    expect(sim.kineticEnergy[i]).toBeCloseTo(0.5 * 2 * 25 * t * t, 2);
  });
});
