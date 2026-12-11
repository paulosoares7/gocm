import { useEffect, useRef } from "react";

// Limita o salto de tempo apos a aba ficar em segundo plano.
const MAX_FRAME_DELTA = 0.1; // s

// Executa `callback(deltaSegundos)` a cada quadro (requestAnimationFrame)
// enquanto `active` for verdadeiro. O callback mais recente e sempre usado.
export function useAnimationFrame(callback: (delta: number) => void, active = true) {
  const callbackRef = useRef(callback);
  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    let last: number | null = null;

    const loop = (now: number) => {
      const delta = last === null ? 0 : Math.min((now - last) / 1000, MAX_FRAME_DELTA);
      last = now;
      callbackRef.current(delta);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(frame);
  }, [active]);
}
