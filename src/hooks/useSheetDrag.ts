import { PointerEvent, useCallback, useRef, useState } from "react";

export type SheetSnap = "half" | "full";

// Alturas do bottom sheet (porcentagem da viewport).
export const SHEET_HEIGHT: Record<SheetSnap, number> = { half: 40, full: 90 };

const SNAP_THRESHOLD = 60; // px arrastados para mudar de altura

// Arraste vertical do bottom sheet pela alca: sobe para 90%, desce para 40% ou fecha.
export function useSheetDrag(onClose: () => void) {
  const [snap, setSnap] = useState<SheetSnap>("half");
  const [offset, setOffset] = useState(0); // px; negativo = para cima
  const [dragging, setDragging] = useState(false);
  const startY = useRef<number | null>(null);

  const onPointerDown = useCallback((event: PointerEvent<HTMLElement>) => {
    startY.current = event.clientY;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }, []);

  const onPointerMove = useCallback((event: PointerEvent<HTMLElement>) => {
    if (startY.current === null) return;
    setOffset(event.clientY - startY.current);
  }, []);

  const onPointerUp = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (startY.current === null) return;
      const delta = event.clientY - startY.current;
      startY.current = null;
      setDragging(false);
      setOffset(0);

      if (delta < -SNAP_THRESHOLD) setSnap("full");
      else if (delta > SNAP_THRESHOLD) {
        if (snap === "full") setSnap("half");
        else onClose();
      } else if (Math.abs(delta) < 4) {
        // toque simples na alca alterna as alturas
        setSnap((current) => (current === "half" ? "full" : "half"));
      }
    },
    [snap, onClose]
  );

  return {
    snap,
    offset,
    dragging,
    handleProps: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
  };
}
