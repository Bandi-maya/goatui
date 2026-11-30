"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MovementArrowChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Places moved since last matchday: positive = up, negative = down, 0 = unchanged. */
  movement?: number;
}

/** Standings movement arrow chip: places gained or lost since last matchday. */
export const MovementArrowChip = React.forwardRef<HTMLSpanElement, MovementArrowChipProps>(function MovementArrowChip(
  { className, movement = 2, ...props }, ref
) {
  const up = movement > 0;
  const flat = movement === 0;
  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
        flat ? "bg-muted text-muted-foreground" : up ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
        className
      )}
      aria-label={flat ? "No movement" : up ? `Up ${movement} places` : `Down ${Math.abs(movement)} places`}
      {...props}
    >
      <svg viewBox="0 0 24 24" className={cn("size-3 fill-current", flat && "hidden")} aria-hidden="true">
        {up ? <path d="M12 4l7 8h-4v8h-6v-8H5l7-8z" /> : <path d="M12 20l-7-8h4V4h6v8h4l-7 8z" />}
      </svg>
      {flat ? <span aria-hidden="true">&mdash;</span> : Math.abs(movement)}
    </span>
  );
});
