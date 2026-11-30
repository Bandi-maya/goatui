"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface MusicAndNoiseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rule?: string;
  note?: string;
  allowed?: boolean;
}

/** Music and noise row: the studio's sound rule for the booking with its note and whether music is allowed. */
export const MusicAndNoiseRow = React.forwardRef<HTMLDivElement, MusicAndNoiseRowProps>(function MusicAndNoiseRow(
  { className, rule = "Music through the house speakers", note = "Volume capped after 9 PM for the next studio", allowed = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{rule}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", allowed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{allowed ? "Allowed" : "Quiet only"}</span>
    </div>
  );
});
