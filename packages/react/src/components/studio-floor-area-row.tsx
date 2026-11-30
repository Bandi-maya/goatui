"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface StudioFloorAreaRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title" | "onSelect"> {
  floor?: string;
  dims?: string;
  area?: string;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** Studio floor area row: a studio floor with its size and ceiling height, and the area in square metres. Selectable. */
export const StudioFloorAreaRow = React.forwardRef<HTMLButtonElement, StudioFloorAreaRowProps>(function StudioFloorAreaRow(
  { className, floor = "Studio A, white floor", dims = "12 m by 9 m, ceiling height 5 m", area = "108 sq m", selected = false, onSelectedChange, onClick, ...props }, ref
) {
  const [on, setOn] = React.useState(selected);
  return (
    <button ref={ref} type="button" aria-pressed={on} onClick={(e) => { setOn(!on); onSelectedChange?.(!on); onClick?.(e); }} className={cn("flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-primary bg-primary/10" : "border-border bg-background", FOCUS_RING, className)} {...props}>
      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-medium text-foreground">{floor}</span>
        <span className="block break-words text-xs text-muted-foreground">{dims}</span>
      </span>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{area}</span>
    </button>
  );
});
