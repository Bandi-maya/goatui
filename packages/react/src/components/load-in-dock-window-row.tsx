"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface LoadInDockWindowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  window?: string;
  dock?: string;
  reserved?: boolean;
}

/** Load in dock window row: the time window and dock for unloading gear, and whether it is reserved. */
export const LoadInDockWindowRow = React.forwardRef<HTMLDivElement, LoadInDockWindowRowProps>(function LoadInDockWindowRow(
  { className, window = "7:30 AM to 8:30 AM", dock = "Dock 2, rear lane", reserved = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{window}</p>
        <p className="break-words text-xs text-muted-foreground">{dock}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", reserved ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{reserved ? "Reserved" : "Not reserved"}</span>
    </div>
  );
});
