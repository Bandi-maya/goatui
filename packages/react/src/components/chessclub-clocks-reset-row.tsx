"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ChessclubClocksResetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  reset?: boolean;
}

/** Chessclub clocks reset row: the clocks and whether it is reset. */
export const ChessclubClocksResetRow = React.forwardRef<HTMLDivElement, ChessclubClocksResetRowProps>(function ChessclubClocksResetRow(
  { className, item = "Clocks, digital pair", note = "Set to the club time limit", reset = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", reset ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{reset ? "Reset" : "Not reset"}</span>
    </div>
  );
});
