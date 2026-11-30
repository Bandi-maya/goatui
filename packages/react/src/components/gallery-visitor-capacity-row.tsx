"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface GalleryVisitorCapacityRowProps extends Base {
  /** Visitors in the gallery now. */
  current: number;
  /** Capacity. */
  capacity: number;
}

/** Visitor capacity row. Says Space available or Full. */
export const GalleryVisitorCapacityRow = React.forwardRef<HTMLDivElement, GalleryVisitorCapacityRowProps>(({ current, capacity, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "In the gallery"}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{current} of {capacity}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", current >= capacity ? "bg-warning/20" : "bg-success/15")}>{current >= capacity ? "Full" : "Space available"}</span>
    </div>
  );
});
GalleryVisitorCapacityRow.displayName = "GalleryVisitorCapacityRow";
