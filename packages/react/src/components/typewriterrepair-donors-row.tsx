"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairDonorsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Donor machines held. */
  machines: number;
  /** Parts taken from them. */
  taken: number;
  /** Parts left on them. */
  left: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A donor machines row. A cell for each part, solid when taken and an outline when left, and a line in words (Donors 3 machines, 12 parts taken, 5 left). Counts are props from the bench, display only, nothing is advised. */
const TypewriterrepairDonorsRow = React.forwardRef<HTMLDivElement, TypewriterrepairDonorsRowProps>(({ machines, taken, left, className, ...props }, ref) => {
  const total = Math.min(taken + left, 40);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-5 w-5 rounded-md border-2 border-foreground", i < taken ? "bg-foreground" : "bg-card")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Donors ${plural(machines, "machine")}, ${taken} parts taken, ${left} left`}</p>
    </div>
  );
});
TypewriterrepairDonorsRow.displayName = "TypewriterrepairDonorsRow";

export { TypewriterrepairDonorsRow };
