"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchEyeletsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Eyelets set. */
  set: number;
  /** Eyelets to set. */
  eyelets: number;
}


/** An eyelets row. An eyelet ring for each eyelet to set, solid for one set and an outline for one waiting, and a line in words (Eyelets 6 of 8 eyelets set). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchEyeletsRow = React.forwardRef<HTMLDivElement, CobblerbenchEyeletsRowProps>(({set, eyelets, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(eyelets, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-7 items-center justify-center rounded-full border-2 border-foreground", i < set ? "bg-foreground" : "bg-card")}>{i < set ? <span className="block h-2 w-2 rounded-full bg-card" /> : <span className="block h-3 w-3 rounded-full border-2 border-dashed border-foreground" />}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Eyelets ${set} of ${eyelets} eyelets set`}</p>
    </div>
  );
});
CobblerbenchEyeletsRow.displayName = "CobblerbenchEyeletsRow";

export { CobblerbenchEyeletsRow };
