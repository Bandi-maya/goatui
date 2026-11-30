import * as React from "react";
import { cn } from "../lib/utils";

export interface DragHandleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Name of the item this handle moves, used in the accessible name. */
  itemLabel?: string;
}

/** Grip button for dragging. 44px hit area, touch-action none so touch drags do not scroll the page. Wire pointer or key handlers from the parent. */
export const DragHandle = React.forwardRef<HTMLButtonElement, DragHandleProps>(({ itemLabel, className, "aria-label": ariaLabel, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    aria-label={ariaLabel ?? (itemLabel ? `Reorder ${itemLabel}` : "Reorder")}
    className={cn("inline-flex size-11 shrink-0 cursor-grab touch-none select-none items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-ring", className)}
    {...props}
  >
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
      {[4, 8, 12].flatMap((y) => [5.5, 10.5].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" />))}
    </svg>
  </button>
));
DragHandle.displayName = "DragHandle";
