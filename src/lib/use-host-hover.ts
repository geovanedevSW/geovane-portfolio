import { useCallback, useRef } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";

type Handler = (e: ReactMouseEvent<HTMLDivElement>) => void;

/**
 * Faz o ícone animar com o hover/foco do elemento interativo que o contém
 * (link, botão ou [data-icon-host]), e não só quando o cursor passa sobre o SVG.
 */
export function useHostHover(onEnter: Handler, onLeave: Handler) {
  const handlers = useRef({ onEnter, onLeave });
  handlers.current = { onEnter, onLeave };
  const cleanup = useRef<() => void>(() => {});

  return useCallback((node: HTMLDivElement | null) => {
    cleanup.current();
    cleanup.current = () => {};
    if (!node) return;

    const host =
      node.parentElement?.closest<HTMLElement>("a, button, [data-icon-host]") ?? node;
    const enter = (e: Event) => handlers.current.onEnter(e as unknown as ReactMouseEvent<HTMLDivElement>);
    const leave = (e: Event) => handlers.current.onLeave(e as unknown as ReactMouseEvent<HTMLDivElement>);

    host.addEventListener("mouseenter", enter);
    host.addEventListener("mouseleave", leave);
    host.addEventListener("focusin", enter);
    host.addEventListener("focusout", leave);
    cleanup.current = () => {
      host.removeEventListener("mouseenter", enter);
      host.removeEventListener("mouseleave", leave);
      host.removeEventListener("focusin", enter);
      host.removeEventListener("focusout", leave);
    };
  }, []);
}
