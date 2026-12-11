export interface Vector2 {
  x: number;
  y: number;
}

export function degToRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function decompose(magnitude: number, degrees: number): Vector2 {
  const theta = degToRad(degrees);
  return {
    x: Math.cos(theta) * magnitude,
    y: Math.sin(theta) * magnitude,
  };
}

// sqrt(x^2 + y^2): mesma forma usada antes para o modulo da forca (valor exibido sem arredondamento no PDF),
// evitando a diferenca de ultimo digito que Math.hypot pode introduzir.
export function magnitude(x: number, y: number): number {
  return Math.sqrt(x * x + y * y);
}
