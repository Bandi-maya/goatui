"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface DragSplitViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  start: React.ReactNode;
  end: React.ReactNode;
  /** Size of the start pane in percent. */
  size?: number;
  defaultSize?: number;
  onSizeChange?: (size: number) => void;
  min?: number;
  max?: number;
  orientation?: "horizontal" | "vertical";
  handleLabel?: string;
}

/** Two panes with a draggable divider. The divider is a separator you can also move with the arrow keys, Home and End. */
const DragSplitView = React.forwardRef<HTMLDivElement, DragSplitViewProps>(
  ({ start, end, size, defaultSize = 40, onSizeChange, min = 15, max = 85, orientation = "horizontal", handleLabel = "Resize panes", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSize);
    const box = React.useRef<HTMLDivElement | null>(null);
    const dragging = React.useRef(false);
    const cur = size ?? inner;
    const horiz = orientation === "horizontal";
    const set = (n: number) => { const v = Math.round(Math.min(max, Math.max(min, n))); setInner(v); onSizeChange?.(v); };
    const fromPointer = (e: React.PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      const total = horiz ? r.width : r.height;
      if (!total) return;
      set(((horiz ? e.clientX - r.left : e.clientY - r.top) / total) * 100);
    };
    return (
      <div ref={(n) => { box.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} data-orientation={orientation} className={cn("flex overflow-hidden", horiz ? "flex-row" : "flex-col", className)} {...props}>
        <div className="min-h-0 min-w-0 overflow-auto" style={{ flexBasis: `${cur}%`, flexGrow: 0, flexShrink: 0 }}>{start}</div>
        <div
          role="separator"
          tabIndex={0}
          aria-label={handleLabel}
          aria-orientation={horiz ? "vertical" : "horizontal"}
          aria-valuenow={cur}
          aria-valuemin={min}
          aria-valuemax={max}
          onPointerDown={(e) => { dragging.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); }}
          onPointerMove={(e) => { if (dragging.current) fromPointer(e); }}
          onPointerUp={() => { dragging.current = false; }}
          onKeyDown={(e) => {
            const dec = horiz ? "ArrowLeft" : "ArrowUp";
            const inc = horiz ? "ArrowRight" : "ArrowDown";
            if (e.key === dec) { e.preventDefault(); set(cur - 5); }
            if (e.key === inc) { e.preventDefault(); set(cur + 5); }
            if (e.key === "Home") { e.preventDefault(); set(min); }
            if (e.key === "End") { e.preventDefault(); set(max); }
          }}
          className={cn("shrink-0 touch-none bg-border transition-colors hover:bg-primary focus-visible:bg-primary focus-visible:outline-none", horiz ? "w-1 cursor-col-resize" : "h-1 cursor-row-resize")}
        />
        <div className="min-h-0 min-w-0 flex-1 overflow-auto">{end}</div>
      </div>
    );
  }
);
DragSplitView.displayName = "DragSplitView";
export { DragSplitView };
