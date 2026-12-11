import { RefObject, useEffect } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

// Esc fecha o painel; com trapFocus (modos sobrepostos) o foco fica preso nele
// e volta ao elemento de origem ao fechar.
export function useDrawerBehavior(
  ref: RefObject<HTMLElement>,
  open: boolean,
  trapFocus: boolean,
  onClose: () => void
) {
  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      // Teclas dentro de modais (react-modal) pertencem ao modal.
      if ((event.target as Element)?.closest?.(".ReactModal__Overlay")) return;

      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (!trapFocus || event.key !== "Tab" || !ref.current) return;

      const items = Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !ref.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !ref.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [ref, open, trapFocus, onClose]);

  // Foco inicial no painel e retorno ao elemento de origem.
  useEffect(() => {
    if (!open || !trapFocus) return;
    const origin = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    return () => origin?.focus?.();
  }, [ref, open, trapFocus]);
}
