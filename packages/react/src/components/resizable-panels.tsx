"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface ResizablePanelsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  first: React.ReactNode;
  second: React.ReactNode;
  direction?: "horizontal" | "vertical";
  /** Size of the first panel, percent of the container. */
  size?: number;
  defaultSize?: number;
  onSizeChange?: (size: number) => void;
  /** Smallest size of the first panel, percent. Default 15. */
  minSize?: number;
  /** Largest size of the first panel, percent. Default 85. */
  maxSize?: number;
  /** Keyboard step, percent. Shift multiplies by 4. Default 5. */
  step?: number;
  /** Accessible name of the handle. Default "Resize panels". */
  handleLabel?: string;
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Two panels with a draggable, keyboard-operable handle (role separator, arrow keys, Home and End). */
export const ResizablePanels = React.forwardRef<HTMLDivElement, ResizablePanelsProps>(
  ({ first, second, direction = "horizontal", size, defaultSize = 50, onSizeChange, minSize = 15, maxSize = 85, step = 5, handleLabel = "Resize panels", className, ...props }, ref) => {
    const [value, setValue] = useControllable(size, clamp(defaultSize, minSize, maxSize), onSizeChange);
    const box = React.useRef<HTMLDivElement | null>(null);
    const firstId = React.useId();
    const horizontal = direction === "horizontal";
    const set = (n: number) => Number.isFinite(n) && setValue(clamp(Math.round(n * 10) / 10, minSize, maxSize));

    const onKeyDown = (e: React.KeyboardEvent) => {
      const k = e.shiftKey ? step * 4 : step;
      const dec = horizontal ? "ArrowLeft" : "ArrowUp";
      const inc = horizontal ? "ArrowRight" : "ArrowDown";
      if (e.key === dec) set(value - k);
      else if (e.key === inc) set(value + k);
      else if (e.key === "Home") set(minSize);
      else if (e.key === "End") set(maxSize);
      else return;
      e.preventDefault();
    };
    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    };
    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!e.currentTarget.hasPointerCapture?.(e.pointerId)) return;
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      const total = horizontal ? r.width : r.height;
      if (total <= 0) return;
      set(((horizontal ? e.clientX - r.left : e.clientY - r.top) / total) * 100);
    };
    const setRefs = (n: HTMLDivElement | null) => {
      box.current = n;
      if (typeof ref === "function") ref(n);
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = n;
    };

    return (
      <div ref={setRefs} className={cn("flex min-h-0 min-w-0", horizontal ? "flex-row" : "flex-col", className)} {...props}>
        <div id={firstId} className="min-h-0 min-w-0 overflow-auto" style={{ flexBasis: `${value}%`, flexGrow: 0, flexShrink: 0 }}>{first}</div>
        <div
          role="separator"
          tabIndex={0}
          aria-label={handleLabel}
          aria-orientation={horizontal ? "vertical" : "horizontal"}
          aria-valuenow={Math.round(value)}
          aria-valuemin={minSize}
          aria-valuemax={maxSize}
          aria-controls={firstId}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          className={cn(
            "relative shrink-0 touch-none bg-border outline-none transition-colors hover:bg-primary focus-visible:bg-primary",
            horizontal ? "w-px cursor-col-resize" : "h-px cursor-row-resize",
            "after:absolute after:content-['']",
            horizontal ? "after:-inset-x-[22px] after:inset-y-0" : "after:-inset-y-[22px] after:inset-x-0"
          )}
        />
        <div className="min-h-0 min-w-0 flex-1 overflow-auto">{second}</div>
      </div>
    );
  }
);
ResizablePanels.displayName = "ResizablePanels";
