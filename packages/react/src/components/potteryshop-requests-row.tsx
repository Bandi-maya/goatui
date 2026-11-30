"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopRequestsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Kinds of customer request with how many were logged. */
  kinds: PotteryshopRequest[];
}

export interface PotteryshopRequest {
  id: string;
  /** Kind as written, such as Custom colour. */
  label: string;
  /** Requests logged. */
  count: number;
}

/** A customer requests row. A pill for each kind of request with the count in a badge, the most asked solid, and a line in words (Requests 3 kinds, 11 logged, most Custom colour). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopRequestsRow = React.forwardRef<HTMLDivElement, PotteryshopRequestsRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.count, 0);
  const top = Math.max(0, ...kinds.map((k) => k.count));
  const most = kinds.find((k) => k.count === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2 text-xs font-bold tabular-nums">{kinds.map((k) => (<li key={k.id} className={cn("flex items-center gap-1.5 rounded-md border-2 border-foreground py-1 pl-2 pr-1", k === most ? "bg-foreground text-background" : "bg-card text-foreground")}><span>{k.label}</span><span className={cn("rounded-sm px-1.5", k === most ? "bg-background text-foreground" : "bg-foreground text-background")}>{k.count}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Requests none logged" : `Requests ${kinds.length} ${kinds.length === 1 ? "kind" : "kinds"}, ${total} logged, most ${most.label}`}</p>
    </div>
  );
});
PotteryshopRequestsRow.displayName = "PotteryshopRequestsRow";

export { PotteryshopRequestsRow };
