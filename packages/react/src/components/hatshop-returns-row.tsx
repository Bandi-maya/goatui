"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopReturnsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hats brought back by reason. */
  reasons: HatshopReason[];
}

export interface HatshopReason {
  id: string;
  /** Reason as written. */
  label: string;
  /** Hats returned for the reason. */
  count: number;
}

/** A hat returns row. One bar split by reason, with a letter on each block and a legend that gives every reason as a word and a number, and a line in words (Returns 5, Size 2, Mind 2, Fault 1). Counts are props from the desk, nothing is advised. */
const HatshopReturnsRow = React.forwardRef<HTMLDivElement, HatshopReturnsRowProps>(({ reasons, className, ...props }, ref) => {
  const total = reasons.reduce((a, r) => a + r.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-7 gap-0.5 text-xs font-bold">{reasons.map((r, i) => (<span key={r.id} style={{ flexGrow: Math.max(r.count, 0.3) }} className={cn("flex min-w-6 basis-0 items-center justify-center rounded-md border-2 border-foreground", i % 2 === 0 ? "bg-foreground text-card" : "text-foreground")}>{r.label.slice(0, 1).toUpperCase()}</span>))}</div>
      <ul aria-hidden className="mt-1.5 flex flex-wrap gap-x-3 text-xs font-semibold text-foreground">{reasons.map((r) => (<li key={r.id}>{`${r.label} ${r.count}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Returns ${total}, ${reasons.map((r) => `${r.label} ${r.count}`).join(", ")}`}</p>
    </div>
  );
});
HatshopReturnsRow.displayName = "HatshopReturnsRow";

export { HatshopReturnsRow };
