"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyJarBatchLabelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Batch code, for example B-2026-07. */
  batch: string;
  /** Floral source, for example Wildflower. */
  source: string;
  /** Jars in the batch. */
  jars: number;
  /** Net weight per jar in grams. */
  grams: number;
  /** Harvest date text. */
  harvested: string;
  /** Whether labels are printed. */
  printed: boolean;
  /** Called when Print labels is pressed, shown while not printed. */
  onPrint?: () => void;
}

/** A honey jar batch label row. Batch code in monospace, floral source, jars and net weight per jar, harvest date, a state in words (Labels printed with a tick, Labels not printed) and a Print labels button while not printed. */
const HoneyJarBatchLabelRow = React.forwardRef<HTMLDivElement, HoneyJarBatchLabelRowProps>(({ batch, source, jars, grams, harvested, printed, onPrint, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", printed ? "border-success" : "border-warning", className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="font-mono text-sm font-bold text-foreground">{batch}</p><p className="break-words text-sm text-foreground">{source}, {jars} {jars === 1 ? "jar" : "jars"} of {grams} g</p><p className="text-xs text-muted-foreground">Harvested {harvested}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{printed && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{printed ? "Labels printed" : "Labels not printed"}</p></div>
    {!printed && <button type="button" onClick={onPrint} className="min-h-10 shrink-0 rounded-md border-2 border-primary bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Print labels</button>}
  </div>
));
HoneyJarBatchLabelRow.displayName = "HoneyJarBatchLabelRow";

export { HoneyJarBatchLabelRow };
