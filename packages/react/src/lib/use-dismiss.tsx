import * as React from "react";

/** Calls onDismiss on a pointer press outside `ref` while `active`. */
export function useOutsidePress(ref: React.RefObject<HTMLElement | null>, active: boolean, onDismiss: () => void) {
  React.useEffect(() => {
    if (!active) return;
    const h = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) onDismiss();
    };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, [ref, active, onDismiss]);
}

export function Chevron({ dir = "down", size = 16 }: { dir?: "down" | "left" | "right"; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={dir === "down" ? "M4 6l4 4 4-4" : dir === "left" ? "M10 3.5L5.5 8l4.5 4.5" : "M6 3.5L10.5 8 6 12.5"} />
    </svg>
  );
}
