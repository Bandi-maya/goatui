"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayCradlesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cradles in the yard. */
  cradles: SlipwayCradle[];
}

export interface SlipwayCradle {
  id: string;
  /** Cradle as written. */
  label: string;
  /** Whether a boat sits on the cradle. */
  occupied: boolean;
}

/** A yard cradles row. A cradle shape for each cradle, solid with a hull mark when a boat sits on it and dashed when empty, with the label under it, and a line in words (Cradles 5 of 8 occupied, 3 empty, or All 8 cradles occupied). States are props from the desk, nothing is advised. */
const SlipwayCradlesRow = React.forwardRef<HTMLDivElement, SlipwayCradlesRowProps>(({ cradles, className, ...props }, ref) => {
  const n = cradles.filter((c) => c.occupied).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{cradles.map((c) => (<li key={c.id} className="flex flex-col items-center gap-0.5 text-xs font-bold text-foreground"><span className={cn("flex h-7 w-9 items-end justify-center rounded-md border-2 border-foreground pb-0.5", c.occupied ? "bg-foreground" : "border-dashed bg-card")}>{c.occupied ? <span className="h-2 w-6 rounded-b-full bg-card" /> : null}</span><span>{c.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === cradles.length ? `All ${cradles.length} cradles occupied` : `Cradles ${n} of ${cradles.length} occupied, ${cradles.length - n} empty`}</p>
    </div>
  );
});
SlipwayCradlesRow.displayName = "SlipwayCradlesRow";

export { SlipwayCradlesRow };
