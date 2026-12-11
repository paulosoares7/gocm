import { useEffect, useRef, useState } from "react";

export interface ElementSize {
  width: number;
  height: number;
}

// Tamanho atual de um elemento via ResizeObserver (1 atualizacao por quadro).
export function useResizeObserver<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return;

    let frame = 0;
    const observer = new ResizeObserver(([entry]) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { width, height } = entry.contentRect;
        setSize((current) =>
          current.width === width && current.height === height ? current : { width, height }
        );
      });
    });
    observer.observe(element);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return { ref, ...size };
}
