"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface AgeGroupPlacementRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  child?: string;
  group?: string;
  room?: string;
  placed?: boolean;
}

/** Age group placement row: the room group a child is placed in, with the room and whether the placement is confirmed. */
export const AgeGroupPlacementRow = React.forwardRef<HTMLDivElement, AgeGroupPlacementRowProps>(function AgeGroupPlacementRow(
  { className, child = "Aarav", group = "Toddlers, 2 to 3 years", room = "Sunflower room", placed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{child}</p>
        <p className="break-words text-xs text-muted-foreground">{group}</p>
        <p className="break-words text-xs text-muted-foreground">{room}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", placed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{placed ? "Placed" : "Pending"}</span>
    </div>
  );
});
