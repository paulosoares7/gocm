import { decompose, magnitude } from "./vectors";
import { round } from "../utils/format";
import { PRECISION } from "./constants";

export interface ParticleInput {
  positionX: number;
  positionY: number;
  mass: number;
  force: number;
  degrees: number;
}

export interface CenterOfMass {
  x: number;
  y: number;
  mr: number;
  fr: number;
  fx: number;
  fy: number;
  aCmX: number;
  aCmY: number;
  rCmR: number;
  aCmR: number;
}

interface ParticleTerms {
  positionX: number;
  positionY: number;
  mass: number;
  fx: number;
  fy: number;
}

// Soma fn(item) em ordem; com `decimals`, arredonda o acumulado a cada passo.
export function sumBy<T>(
  list: T[],
  fn: (item: T) => number,
  decimals?: number
): number {
  return list.reduce((acc, item) => {
    const next = acc + fn(item);
    return decimals === undefined ? next : round(next, decimals);
  }, 0);
}

function toTerms(particle: ParticleInput): ParticleTerms {
  // Number(): os campos podem chegar como string do formulario/localStorage.
  const force = decompose(Number(particle.force), Number(particle.degrees));
  return {
    positionX: Number(particle.positionX),
    positionY: Number(particle.positionY),
    mass: Number(particle.mass),
    fx: force.x,
    fy: force.y,
  };
}

export function computeCenterOfMass(particles: ParticleInput[]): CenterOfMass {
  const terms = particles.map(toTerms);
  const d = PRECISION.CENTER_OF_MASS;

  const mr = sumBy(terms, (p) => p.mass, d);
  const x = sumBy(terms, (p) => (p.positionX * p.mass) / mr, d);
  const y = sumBy(terms, (p) => (p.positionY * p.mass) / mr, d);
  const aCmX = sumBy(terms, (p) => p.fx / mr, d);
  const aCmY = sumBy(terms, (p) => p.fy / mr, d);
  const fx = sumBy(terms, (p) => p.fx, d);
  const fy = sumBy(terms, (p) => p.fy, d);
  // Soma dos modulos individuais, sem arredondamento (comportamento original).
  const fr = sumBy(terms, (p) => magnitude(p.fx, p.fy));

  return {
    x,
    y,
    mr,
    fr,
    fx,
    fy,
    aCmX,
    aCmY,
    rCmR: round(magnitude(x, y), d),
    aCmR: round(magnitude(aCmX, aCmY), d),
  };
}
