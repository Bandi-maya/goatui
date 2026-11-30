"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GarmentTagNumberRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  tag?: string;
  garment?: string;
  stage?: "received" | "in-process" | "ready";
}

/** Garment tag number row: the ticket number on a garment, what it is and which stage it has reached. */
export const GarmentTagNumberRow = React.forwardRef<HTMLDivElement, GarmentTagNumberRowProps>(function GarmentTagNumberRow(
  { className, tag = "Tag 20418", garment = "Navy two piece suit", stage = "received", ...props }, ref
) {
  const labels = { received: "Received", "in-process": "In process", ready: "Ready" } as const;
  const tone = { received: "border-border bg-muted text-muted-foreground", "in-process": "border-warning/40 bg-warning/10 text-warning", ready: "border-success/40 bg-success/10 text-success" } as const;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold tabular-nums text-foreground">{tag}</p>
        <p className="break-words text-xs text-muted-foreground">{garment}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone[stage])}>{labels[stage]}</span>
    </div>
  );
});
