"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconGustRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gust reading. */
  gust: number;
  /** Gust speed at which the tower closes, as the site states it. */
  closeAt: number;
  /** Unit as written, for example mph. */
  unit: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A gust closure row. A bar for the gust against the closure mark, with a tick at the mark, and the state in words (Gusts 28 mph, tower open, closes at 40 mph, or Gusts 45 mph, tower closed, over the 40 mph mark). The frame turns to the destructive token when closed. Readings and the mark are props from the site, nothing is advised. */
const BeaconGustRow = React.forwardRef<HTMLDivElement, BeaconGustRowProps>(({ gust, closeAt, unit, className, ...props }, ref) => {
  const shut = gust >= closeAt;
  const top = Math.max(closeAt * 1.25, gust);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[shut ? "destructive" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Gust" aria-valuemin={0} aria-valuemax={top} aria-valuenow={gust} className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${top > 0 ? (gust / top) * 100 : 0}%` }} /><span aria-hidden className="absolute -top-1 h-6 w-0.5 bg-foreground" style={{ left: `${top > 0 ? (closeAt / top) * 100 : 0}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{shut ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{shut ? `Gusts ${gust} ${unit}, tower closed, over the ${closeAt} ${unit} mark` : `Gusts ${gust} ${unit}, tower open, closes at ${closeAt} ${unit}`}</p>
    </div>
  );
});
BeaconGustRow.displayName = "BeaconGustRow";

export { BeaconGustRow };
