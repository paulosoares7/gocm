// Limites de eixos para graficos espaciais com escala isometrica
// (mesma quantidade de metros por pixel em x e em y).

export interface Bounds {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export interface Point {
  x: number;
  y: number;
}

// Menor retangulo que contem os pontos; intervalos nulos ganham `minSpan`.
export function boundsOf(points: Point[], minSpan = 1): Bounds {
  if (points.length === 0) {
    return { xMin: -minSpan / 2, xMax: minSpan / 2, yMin: -minSpan / 2, yMax: minSpan / 2 };
  }
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  return ensureSpan(
    { xMin: Math.min(...xs), xMax: Math.max(...xs), yMin: Math.min(...ys), yMax: Math.max(...ys) },
    minSpan
  );
}

function ensureSpan(b: Bounds, minSpan: number): Bounds {
  const fix = (min: number, max: number): [number, number] => {
    if (max - min >= minSpan) return [min, max];
    const center = (min + max) / 2;
    return [center - minSpan / 2, center + minSpan / 2];
  };
  const [xMin, xMax] = fix(b.xMin, b.xMax);
  const [yMin, yMax] = fix(b.yMin, b.yMax);
  return { xMin, xMax, yMin, yMax };
}

// Margem proporcional ao maior intervalo, igual nos dois eixos.
export function padBounds(b: Bounds, fraction: number): Bounds {
  const pad = Math.max(b.xMax - b.xMin, b.yMax - b.yMin) * fraction;
  return { xMin: b.xMin - pad, xMax: b.xMax + pad, yMin: b.yMin - pad, yMax: b.yMax + pad };
}

// Expande o eixo "folgado" para que metros/pixel seja igual em x e y,
// mantendo o centro. width/height: tamanho da area de plotagem em pixels.
export function isometricBounds(b: Bounds, width: number, height: number): Bounds {
  if (width <= 0 || height <= 0) return b;
  const metersPerPixel = Math.max((b.xMax - b.xMin) / width, (b.yMax - b.yMin) / height);
  const halfX = (metersPerPixel * width) / 2;
  const halfY = (metersPerPixel * height) / 2;
  const cx = (b.xMin + b.xMax) / 2;
  const cy = (b.yMin + b.yMax) / 2;
  return { xMin: cx - halfX, xMax: cx + halfX, yMin: cy - halfY, yMax: cy + halfY };
}
