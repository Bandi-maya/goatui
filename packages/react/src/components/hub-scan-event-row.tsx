"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HubScanEventRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  hub?: string;
  time?: string;
  event?: string;
  latest?: boolean;
}

/** Hub scan event row: a scan at a sorting hub with time and event, the latest one highlighted. */
export const HubScanEventRow = React.forwardRef<HTMLDivElement, HubScanEventRowProps>(function HubScanEventRow(
  { className, hub = "Hyderabad sorting hub", time = "28 Nov, 9:12 PM", event = "Departed facility", latest = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-start gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span aria-hidden="true" className={cn("mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full", latest ? "bg-primary" : "bg-muted-foreground/40")} />
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm font-medium", latest ? "text-foreground" : "text-muted-foreground")}>{event}</p>
        <p className="break-words text-xs text-muted-foreground">{hub} · <span className="tabular-nums">{time}</span></p>
      </div>
    </div>
  );
});
