"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface SwipeDeleteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Called when the row is swiped past the threshold or the delete button is used. */
  onDelete: () => void;
  deleteLabel?: string;
  /** Drag distance in px that deletes the row. */
  threshold?: number;
}

/** List row. Drag it left to reveal Delete, release past the threshold to delete. The button and the Delete key work without a pointer. */
const SwipeDeleteRow = React.forwardRef<HTMLDivElement, SwipeDeleteRowProps>(
  ({ onDelete, deleteLabel = "Delete", threshold = 96, className, children, ...props }, ref) => {
    const [dx, setDx] = React.useState(0);
    const [gone, setGone] = React.useState(false);
    const start = React.useRef<number | null>(null);
    const remove = () => { setGone(true); onDelete(); };
    if (gone) return null;
    return (
      <div ref={ref} className={cn("relative overflow-hidden rounded-lg border border-border bg-destructive", className)} {...props}>
        <button type="button" onClick={remove} tabIndex={dx < 0 ? 0 : -1} className="absolute inset-y-0 right-0 flex w-24 items-center justify-center text-sm font-medium text-destructive-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {deleteLabel}
        </button>
        <div
          data-swiping={dx < 0 ? "true" : "false"}
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); remove(); } }}
          onPointerDown={(e) => { start.current = e.clientX; }}
          onPointerMove={(e) => { if (start.current !== null) setDx(Math.min(0, Math.max(-160, e.clientX - start.current))); }}
          onPointerUp={() => { const d = dx; start.current = null; if (-d >= threshold) remove(); else setDx(d < -40 ? -96 : 0); }}
          onPointerCancel={() => { start.current = null; setDx(0); }}
          style={{ transform: `translateX(${dx}px)` }}
          className={cn("relative touch-pan-y select-none bg-card p-3 text-sm text-card-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", start.current === null && "transition-transform duration-200 motion-reduce:transition-none")}
        >
          {children}
        </div>
      </div>
    );
  }
);
SwipeDeleteRow.displayName = "SwipeDeleteRow";
export { SwipeDeleteRow };
