"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VarroaMiteCountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Hive name or number. */
  hive: string;
  /** Mites counted per 100 bees. */
  per100: number;
  /** Treatment threshold in mites per 100 bees, from the keeper's own guidance. */
  threshold?: number;
  /** Test date text. */
  testedOn: string;
}

/** A varroa mite count row. Hive, mites per 100 bees in large type, the threshold, and a state in words: Below your threshold (success), At or above your threshold (warning) or Well above your threshold (destructive, double the threshold). A fixed line points to local beekeeping guidance. */
const VarroaMiteCountRow = React.forwardRef<HTMLDivElement, VarroaMiteCountRowProps>(({ hive, per100, threshold = 3, testedOn, className, ...props }, ref) => {
  const high = per100 >= threshold * 2, mid = per100 >= threshold;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-3", high ? "border-destructive" : mid ? "border-warning" : "border-success", className)} {...props}>
      <div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold text-foreground">{hive}</p><p className="text-xs text-muted-foreground">Tested {testedOn}, threshold {threshold} per 100 bees</p><p role="status" className="mt-0.5 text-xs font-semibold text-foreground">{high ? "Well above your threshold" : mid ? "At or above your threshold" : "Below your threshold"}</p>{mid && <p className="text-xs text-muted-foreground">Check your local beekeeping guidance on treatment.</p>}</div>
      <p className="shrink-0 text-right text-3xl font-bold tabular-nums text-foreground">{per100}<span className="block text-[11px] font-semibold">per 100</span></p>
    </div>
  );
});
VarroaMiteCountRow.displayName = "VarroaMiteCountRow";

export { VarroaMiteCountRow };
