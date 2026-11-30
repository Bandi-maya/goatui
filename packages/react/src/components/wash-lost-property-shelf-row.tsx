"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WashLostPropertyShelfRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  shelf?: string;
  note?: string;
  held?: boolean;
}

/** Wash lost property shelf row: the lost property shelf and whether an item is held. */
export const WashLostPropertyShelfRow = React.forwardRef<HTMLDivElement, WashLostPropertyShelfRowProps>(function WashLostPropertyShelfRow(
  { className, shelf = "Lost property shelf behind the desk", note = "Items kept for 30 days", held = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{shelf}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", held ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{held ? "Item held" : "Empty"}</span>
    </div>
  );
});
