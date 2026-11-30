"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";

export interface SeriesOrderRowProps extends React.HTMLAttributes<HTMLDivElement> {
  series?: string;
  volume?: number;
  title?: string;
  status?: "read" | "current" | "up-next";
}

/** Series order list row: volume number in reading order with status. */
export const SeriesOrderRow = React.forwardRef<HTMLDivElement, SeriesOrderRowProps>(function SeriesOrderRow(
  { className, series = "The Stormlight Archive", volume = 2, title = "Words of Radiance", status = "current", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2", status === "current" ? "bg-primary/5" : "hover:bg-muted", className)} {...props}>
      <span className={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums",
        status === "read" ? "bg-success/10 text-success" : status === "current" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
      )} aria-label={status === "read" ? `Volume ${volume}, read` : `Volume ${volume}`}>
        {status === "read" ? <TickIcon size={12} /> : volume}
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm", status === "current" ? "font-medium text-primary" : "text-foreground")}>{title}</p>
        <p className="break-words text-xs text-muted-foreground">{series} &middot; book {volume}</p>
      </div>
      <span className="shrink-0 text-xs text-muted-foreground">{status === "read" ? "Read" : status === "current" ? "Reading now" : "Up next"}</span>
    </div>
  );
});
