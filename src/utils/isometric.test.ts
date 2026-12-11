import { boundsOf, isometricBounds, padBounds } from "./isometric";

describe("escala isometrica", () => {
  it("usa o mesmo metro/pixel nos dois eixos", () => {
    const b = isometricBounds({ xMin: 0, xMax: 10, yMin: 0, yMax: 2 }, 500, 400);
    const mppX = (b.xMax - b.xMin) / 500;
    const mppY = (b.yMax - b.yMin) / 400;
    expect(mppX).toBeCloseTo(mppY);
    expect(b.xMin).toBeCloseTo(0);
    expect((b.yMin + b.yMax) / 2).toBeCloseTo(1); // centro preservado
  });

  it("garante intervalo minimo e margem igual", () => {
    expect(boundsOf([{ x: 1, y: 1 }])).toEqual({ xMin: 0.5, xMax: 1.5, yMin: 0.5, yMax: 1.5 });
    expect(padBounds({ xMin: 0, xMax: 10, yMin: 0, yMax: 2 }, 0.1)).toEqual({
      xMin: -1, xMax: 11, yMin: -1, yMax: 3,
    });
  });
});
