"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ClogmakerLeatherUppersTackedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  tacked?: boolean;
}

/** Clogmaker leather uppers tacked row: the leather uppers and whether it is tacked. */
export const ClogmakerLeatherUppersTackedRow = React.forwardRef<HTMLDivElement, ClogmakerLeatherUppersTackedRowProps>(function ClogmakerLeatherUppersTackedRow(
  { className, item = "Leather uppers, tan", note = "Nailed round the rim", tacked = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tacked ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{tacked ? "Tacked" : "Not tacked"}</span>
    </div>
  );
});
