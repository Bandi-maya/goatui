"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperLanternsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lamps lit. */
  lit: number;
  /** Lamps along the towpath. */
  lamps: number;
}


/** A lanterns row. A lamp post for each lamp along the towpath, solid for one lit and an outline for one dark, and a line in words (Lanterns 5 of 8 lamps lit). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperLanternsRow = React.forwardRef<HTMLDivElement, LockkeeperLanternsRowProps>(({ lit, lamps, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(lamps, 24) }, (_, i) => (<li key={i} className="text-foreground"><svg aria-hidden viewBox="0 0 16 28" className="h-8 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><rect x="3" y="2" width="10" height="10" rx="2" fill={i < lit ? "currentColor" : "none"} /><path d="M8 12v14" /></svg></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Lanterns ${lit} of ${lamps} lamps lit`}</p>
    </div>
  );
});
LockkeeperLanternsRow.displayName = "LockkeeperLanternsRow";

export { LockkeeperLanternsRow };
