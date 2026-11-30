"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipCopiesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Copies in stock. */
  total: number;
  /** Copies set aside on holds. */
  reserved: number;
}

const copies = (n: number) => `${n} ${n === 1 ? "copy" : "copies"}`;

/** A copies on hand row. One block per copy, outlined when reserved, and a line in words (5 copies, 2 reserved, 3 free, or 2 copies, 2 reserved, none free). Counts are props from the counter, nothing is reserved. */
const CrateflipCopiesRow = React.forwardRef<HTMLDivElement, CrateflipCopiesRowProps>(({ total, reserved, className, ...props }, ref) => {
  const r = Math.min(Math.max(reserved, 0), total);
  const free = total - r;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: total }, (_, i) => (<span key={i} className={cn("h-6 w-6 rounded-md border-2 border-foreground", i < free ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${copies(total)}, ${r} reserved, ${free === 0 ? "none" : free} free`}</p>
    </div>
  );
});
CrateflipCopiesRow.displayName = "CrateflipCopiesRow";

export { CrateflipCopiesRow };
