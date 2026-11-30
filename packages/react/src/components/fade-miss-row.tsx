"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeMissRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Missed visits on record. */
  missed: number;
  /** Missed visits the shop allows, as it states it. */
  allowed: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A missed visits row. One square for each allowed miss, used ones solid, and a line in words (1 of 3 missed visits used, or Limit reached). The frame turns to the warning token at the limit. Counts are props from the shop's records, nothing is blocked or charged. */
const FadeMissRow = React.forwardRef<HTMLDivElement, FadeMissRowProps>(({ missed, allowed, className, ...props }, ref) => {
  const hit = missed >= allowed;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[hit ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: allowed }, (_, i) => <span key={i} className={cn("block h-4 w-4 rounded-md border-2 border-foreground", i < missed ? "bg-foreground" : "bg-card")} />)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{hit ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{hit ? "Limit reached" : `${missed} of ${plural(allowed, "missed visit")} used`}</p>
    </div>
  );
});
FadeMissRow.displayName = "FadeMissRow";

export { FadeMissRow };
