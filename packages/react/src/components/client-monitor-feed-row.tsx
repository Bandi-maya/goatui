"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ClientMonitorFeedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  monitor?: string;
  feed?: string;
  live?: boolean;
}

/** Client monitor feed row: the monitor in the client area and whether its live feed is on. */
export const ClientMonitorFeedRow = React.forwardRef<HTMLDivElement, ClientMonitorFeedRowProps>(function ClientMonitorFeedRow(
  { className, monitor = "Client monitor, 32 inch", feed = "Tethered feed from camera A", live = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{monitor}</p>
        <p className="break-words text-xs text-muted-foreground">{feed}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", live ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{live ? "Live" : "Off"}</span>
    </div>
  );
});
