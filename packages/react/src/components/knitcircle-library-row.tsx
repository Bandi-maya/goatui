"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleLibraryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pattern books on the shelf. */
  shelf: number;
  /** Pattern books out on loan. */
  out: number;
}


/** A pattern library row. A row of book spines, solid for on the shelf and an outline for out on loan, and a line in words (Library 12 on shelf, 5 out). Counts are props from the desk, display only, nothing is advised. */
const KnitcircleLibraryRow = React.forwardRef<HTMLDivElement, KnitcircleLibraryRowProps>(({ shelf, out, className, ...props }, ref) => {
  const total = Math.min(shelf + out, 40);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap items-end gap-0.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("w-3 rounded-sm border-2 border-foreground", i < shelf ? "bg-foreground" : "bg-card", i % 3 === 0 ? "h-8" : i % 3 === 1 ? "h-7" : "h-6")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Library ${shelf} on shelf, ${out} out`}</p>
    </div>
  );
});
KnitcircleLibraryRow.displayName = "KnitcircleLibraryRow";

export { KnitcircleLibraryRow };
