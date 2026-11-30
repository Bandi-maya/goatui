"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchCureRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes since the glue was set. Supplied by the parent. */
  elapsed: number;
  /** Minutes the glue needs to cure. */
  cure: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A glue cure row. A bar for the minutes elapsed against the cure time and the state in words (Curing, 12 of 30 min, 18 min left, or Cured, 30 min done) with a ring or a tick. The frame is the warning token while curing and the success token once cured. The clock is a prop from the parent, nothing is advised. */
const LensbenchCureRow = React.forwardRef<HTMLDivElement, LensbenchCureRowProps>(({ elapsed, cure, className, ...props }, ref) => {
  const ok = elapsed >= cure;
  const e = Math.max(0, elapsed);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ok ? "success" : "warning"], className)} {...props}>
      <div role="meter" aria-label="Glue cure" aria-valuemin={0} aria-valuemax={cure} aria-valuenow={Math.min(e, cure)} className="h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${Math.min(100, (e / Math.max(cure, 1)) * 100)}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{ok ? `Cured, ${cure} min done` : `Curing, ${e} of ${cure} min, ${cure - e} min left`}</p>
    </div>
  );
});
LensbenchCureRow.displayName = "LensbenchCureRow";

export { LensbenchCureRow };
