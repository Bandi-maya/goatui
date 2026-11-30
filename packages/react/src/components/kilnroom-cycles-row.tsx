"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomCyclesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Firings since the last service. */
  since: number;
  /** Firings the service limit allows. */
  limit: number;
}


/** A firings since service row. Ten cells filled in step with the share of the limit used and the count over the limit, and a line in words (Cycles 38 of 50 firings since service, or Cycles 52 of 50, 2 past the limit). Counts are props from the desk, nothing is advised. */
const KilnroomCyclesRow = React.forwardRef<HTMLDivElement, KilnroomCyclesRowProps>(({ since, limit, className, ...props }, ref) => {
  const n = limit > 0 ? Math.min(10, Math.round((since / limit) * 10)) : 0;
  const over = since > limit;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", over ? "border-warning" : "", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "border-dashed")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{over ? `Cycles ${since} of ${limit}, ${since - limit} past the limit` : `Cycles ${since} of ${limit} firings since service`}</p>
    </div>
  );
});
KilnroomCyclesRow.displayName = "KilnroomCyclesRow";

export { KilnroomCyclesRow };
