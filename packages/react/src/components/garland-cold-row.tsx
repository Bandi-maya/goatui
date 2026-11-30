"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandColdRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Buckets in the cold room. */
  used: number;
  /** Buckets the cold room holds. */
  capacity: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A cold room row. One cell for each bucket place, solid for buckets in and open for the places free, and the state in words (14 of 20 buckets used, 6 free, or Full, or Over by 2 at 20 buckets). The frame turns to the warning token when full and the destructive token when over. Counts are props from the florist, nothing is advised. */
const GarlandColdRow = React.forwardRef<HTMLDivElement, GarlandColdRowProps>(({ used, capacity, className, ...props }, ref) => {
  const over = used > capacity;
  const full = used === capacity;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "destructive" : full ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.min(60, Math.max(used, capacity)) }, (_, i) => <span key={i} className={cn("block h-4 w-4 rounded-md border-2 border-foreground", i < used ? "bg-foreground" : "bg-card", i >= capacity && "ring-2 ring-foreground ring-offset-2 ring-offset-card")} />)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over || full ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{over ? `Over by ${used - capacity} at ${plural(capacity, "bucket")}` : full ? "Full" : `${used} of ${plural(capacity, "bucket")} used, ${capacity - used} free`}</p>
    </div>
  );
});
GarlandColdRow.displayName = "GarlandColdRow";

export { GarlandColdRow };
