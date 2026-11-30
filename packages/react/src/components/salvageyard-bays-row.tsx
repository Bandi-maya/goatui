"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardBaysRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Storage bays in use. */
  used: number;
  /** Storage bays in the yard. */
  bays: number;
}


/** A yard bays row. A numbered cell for each bay, solid when used and dashed when free, and a line in words (Bays 7 of 12 used). Counts are props from the desk, nothing is advised. */
const SalvageyardBaysRow = React.forwardRef<HTMLDivElement, SalvageyardBaysRowProps>(({ used, bays, className, ...props }, ref) => {
  const u = Math.min(used, bays);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="grid grid-cols-6 gap-1">{Array.from({ length: Math.min(bays, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 items-center justify-center rounded-md border-2 border-foreground text-xs font-bold tabular-nums", i < u ? "bg-foreground text-card" : "border-dashed text-foreground")}>{i + 1}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bays ${u} of ${bays} used`}</p>
    </div>
  );
});
SalvageyardBaysRow.displayName = "SalvageyardBaysRow";

export { SalvageyardBaysRow };
