"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Portal } from "./portal";

/** Pointer position while active. Starts at 0, 0 and updates on pointermove. */
export function useDragPosition(active: boolean): { x: number; y: number } {
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  React.useEffect(() => {
    if (!active) return;
    const fn = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", fn);
    return () => window.removeEventListener("pointermove", fn);
  }, [active]);
  return pos;
}

export interface DragOverlayProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  active: boolean;
  /** Viewport position, such as from useDragPosition. */
  x: number;
  y: number;
  /** Shift from the pointer, px. Default 12, 12. */
  offset?: { x: number; y: number };
  children: React.ReactNode;
}

/** A copy of the dragged item that follows the pointer. Rendered in document.body, ignores pointer events, hidden from assistive tech (the live region does the talking). */
export function DragOverlay({ active, x, y, offset = { x: 12, y: 12 }, className, style, children, ...props }: DragOverlayProps) {
  if (!active) return null;
  return (
    <Portal>
      <div aria-hidden="true" className={cn("pointer-events-none fixed left-0 top-0 z-50 rounded-lg border border-border bg-card px-3 py-2 text-sm shadow-lg", className)} style={{ transform: `translate3d(${x + offset.x}px, ${y + offset.y}px, 0)`, ...style }} {...props}>
        {children}
      </div>
    </Portal>
  );
}
