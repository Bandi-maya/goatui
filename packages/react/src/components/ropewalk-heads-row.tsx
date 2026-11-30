"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkHeadsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Spinning heads with whether each is running. */
  heads: RopewalkHead[];
}

export interface RopewalkHead {
  id: string;
  /** Head as written, such as Head 1. */
  label: string;
  /** True when the head is running. */
  running: boolean;
}

/** A spinning heads row. An upright spindle for each head with its name under it and the word running or idle, solid when running and an outline when idle, and a line in words (Heads 3 of 4 running). States are props from the yard, display only, nothing is advised. */
const RopewalkHeadsRow = React.forwardRef<HTMLDivElement, RopewalkHeadsRowProps>(({ heads, className, ...props }, ref) => {
  const n = heads.filter((h) => h.running).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around text-xs font-bold text-foreground">{heads.map((h) => (<li key={h.id} className="flex flex-col items-center gap-1"><span className={cn("block h-12 w-4 rounded-full border-2 border-foreground", h.running ? "bg-foreground" : "bg-card")} /><span>{h.label}</span><span className="text-[10px] font-semibold">{h.running ? "running" : "idle"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{heads.length === 0 ? "Heads none listed" : `Heads ${n} of ${heads.length} running`}</p>
    </div>
  );
});
RopewalkHeadsRow.displayName = "RopewalkHeadsRow";

export { RopewalkHeadsRow };
