"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampPassRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days used on the pass. */
  used: number;
  /** Days the pass covers. */
  total: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A day pass row. One punch per day, filled when used and open when left, and a line in words (Pass 6 of 10 days used, 4 left, or Pass 10 of 10 days used). Counts are props from the desk, nothing is sold. */
const DaycampPassRow = React.forwardRef<HTMLDivElement, DaycampPassRowProps>(({ used, total, className, ...props }, ref) => {
  const u = Math.min(Math.max(used, 0), total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: total }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < u ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{u === total ? `Pass ${u} of ${total} days used` : `Pass ${u} of ${total} days used, ${total - u} left`}</p>
    </div>
  );
});
DaycampPassRow.displayName = "DaycampPassRow";

export { DaycampPassRow };
