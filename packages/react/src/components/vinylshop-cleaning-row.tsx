"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopCleaningRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Records cleaned in the batch. */
  cleaned: number;
  /** Records in the batch. */
  batch: number;
}


/** A record cleaning row. A disc for each record in the batch, solid with a tick when cleaned and an outline when not, and a line in words (Cleaning 6 of 10 records cleaned). Counts are props from the counter, display only, nothing is advised. */
const VinylshopCleaningRow = React.forwardRef<HTMLDivElement, VinylshopCleaningRowProps>(({ cleaned, batch, className, ...props }, ref) => {
  const total = Math.min(batch, 30);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-6 w-6 items-center justify-center rounded-full border-2 border-foreground", i < cleaned ? "bg-foreground text-background" : "bg-card")}>{i < cleaned ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Cleaning ${cleaned} of ${batch} ${batch === 1 ? "record" : "records"} cleaned`}</p>
    </div>
  );
});
VinylshopCleaningRow.displayName = "VinylshopCleaningRow";

export { VinylshopCleaningRow };
