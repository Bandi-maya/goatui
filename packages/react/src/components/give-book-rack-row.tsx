"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GiveBookRackRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rack?: string;
  note?: string;
  stocked?: boolean;
}

/** Give book rack row: the book rack and whether it is stocked. */
export const GiveBookRackRow = React.forwardRef<HTMLDivElement, GiveBookRackRowProps>(function GiveBookRackRow(
  { className, rack = "Book rack by the window", note = "Paperbacks and hardbacks", stocked = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{rack}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", stocked ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{stocked ? "Stocked" : "Empty"}</span>
    </div>
  );
});
