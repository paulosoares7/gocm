import { computeCenterOfMass } from "./centerOfMass";
import { impulse, momentumMagnitude } from "./derived";
import { forcePolygon } from "./forcePolygon";
import { fractionalIndex, nextStepTime, particlesAt, sampleAt } from "./playback";
import { runSimulation } from "./verlet";

const particles = [
  { positionX: 0, positionY: 0, mass: 2, force: 10, degrees: 0 },
  { positionX: 4, positionY: 2, mass: 2, force: 10, degrees: 90 },
];
const cm = computeCenterOfMass(particles);
const sim = runSimulation(cm, 0.5, 2);

test("indice fracionario e proximo passo", () => {
  expect(fractionalIndex(sim.t, 0.75)).toBeCloseTo(1.5);
  expect(nextStepTime(sim.t, 0.5)).toBe(1);
  expect(nextStepTime(sim.t, 0.6)).toBe(1);
});

test("interpolacao de Hermite e exata para aceleracao constante", () => {
  const time = 0.8;
  const s = sampleAt(sim, time);
  expect(s.x).toBeCloseTo(cm.x + 0.5 * cm.aCmX * time * time, 3);
  expect(s.vy).toBeCloseTo(cm.aCmY * time, 3);
});

test("media ponderada das particulas coincide com o CM", () => {
  const time = 1.5;
  const [a, b] = particlesAt(particles, time);
  const s = sampleAt(sim, time);
  expect((a.x * 2 + b.x * 2) / 4).toBeCloseTo(s.x, 3);
  expect((a.y * 2 + b.y * 2) / 4).toBeCloseTo(s.y, 3);
});

test("poligono de forcas fecha na resultante", () => {
  const poly = forcePolygon([{ x: 3, y: 0 }, { x: 0, y: 4 }]);
  expect(poly.edges[1].from).toEqual({ x: 3, y: 0 });
  expect(poly.resultant.magnitude).toBeCloseTo(5);
});

test("impulso igual a variacao do momento linear", () => {
  const p = momentumMagnitude(cm.mr, sim.vx, sim.vy);
  const j = impulse(cm.fx, cm.fy, sim.t);
  p.forEach((pi, i) => expect(pi).toBeCloseTo(j[i], 2));
});
