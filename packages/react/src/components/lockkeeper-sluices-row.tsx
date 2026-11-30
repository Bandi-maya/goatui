"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperSluicesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Paddles drawn. */
  drawn: number;
  /** Paddles on the lock. */
  paddles: number;
}


/** A sluices row. A paddle slot for each paddle, solid with a raised bar for one drawn and an outline for one down, and a line in words (Sluices 2 of 4 paddles drawn). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperSluicesRow = React.forwardRef<HTMLDivElement, LockkeeperSluicesRowProps>(({ drawn, paddles, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(paddles, 24) }, (_, i) => (<li key={i} className={cn("flex h-9 w-7 flex-col justify-start rounded-sm border-2 border-foreground", i < drawn ? "bg-card" : "bg-foreground")}><span className={cn("block h-3 w-full", i < drawn ? "bg-foreground" : "bg-card")} /></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sluices ${drawn} of ${paddles} paddles drawn`}</p>
    </div>
  );
});
LockkeeperSluicesRow.displayName = "LockkeeperSluicesRow";

export { LockkeeperSluicesRow };
