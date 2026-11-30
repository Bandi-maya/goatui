"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrumbSellByRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bread as written. */
  name: string;
  /** Whole days since it was baked. */
  daysOld: number;
  /** Days the bakery sells it at full price. */
  freshDays: number;
  /** Markdown percent after the fresh days. */
  markdownPct: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A bread age row. The bread and its age in words (Baked today, full price, Day 1, full price, or 2 days old, 30% off) with a tick while fresh and a dashed outline with the markdown after. One block for each day of the fresh window fills as days pass. Days and markdown are props from the bakery, nothing is priced or advised. */
const CrumbSellByRow = React.forwardRef<HTMLDivElement, CrumbSellByRowProps>(({ name, daysOld, freshDays, markdownPct, className, ...props }, ref) => {
  const old = daysOld > freshDays;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[old ? "warning" : "plain"], old && "border-dashed", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{name}</p>
      <div aria-hidden className="mt-2 flex gap-1">{Array.from({ length: freshDays + 1 }, (_, i) => <span key={i} className={cn("block h-3 flex-1 rounded-md border-2 border-foreground", i <= daysOld ? "bg-foreground" : "bg-card")} />)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{!old ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{old ? `${plural(daysOld, "day")} old, ${markdownPct}% off` : daysOld === 0 ? "Baked today, full price" : `Day ${daysOld}, full price`}</p>
    </div>
  );
});
CrumbSellByRow.displayName = "CrumbSellByRow";

export { CrumbSellByRow };
