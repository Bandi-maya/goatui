"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SponsorPlacement = "pre-roll" | "mid-roll" | "post-roll";

export interface SponsorReadSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  sponsor?: string;
  placement?: SponsorPlacement;
  seconds?: number;
  scriptReady?: boolean;
}

/** Sponsor read slot row: an ad read position with length and script status. */
export const SponsorReadSlotRow = React.forwardRef<HTMLDivElement, SponsorReadSlotRowProps>(function SponsorReadSlotRow(
  { className, sponsor = "Northwind Coffee", placement = "mid-roll", seconds = 45, scriptReady = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{sponsor}</p>
        <p className="text-xs text-muted-foreground">{placement} · <span className="tabular-nums">{seconds}s</span> host read</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", scriptReady ? "bg-success/10 text-success" : "bg-warning/10 text-warning")}>{scriptReady ? "Script ready" : "Needs script"}</span>
    </div>
  );
});
