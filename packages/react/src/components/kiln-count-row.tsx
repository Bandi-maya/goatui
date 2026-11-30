"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnCounts {
  /** Pieces thrown or built and not yet fired. */
  made: number;
  /** Pieces that are bisque fired. */
  bisqued: number;
  /** Pieces that are glazed. */
  glazed: number;
  /** Pieces that are finished. */
  finished: number;
}

export interface KilnCountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pieces at each stage. */
  counts: KilnCounts;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const KINDS: { key: keyof KilnCounts; label: string; bar: string }[] = [
  { key: "made", label: "Made", bar: "border-dashed border-foreground bg-card" },
  { key: "bisqued", label: "Bisque fired", bar: "border-foreground bg-muted" },
  { key: "glazed", label: "Glazed", bar: "border-primary bg-primary" },
  { key: "finished", label: "Finished", bar: "border-foreground bg-foreground" },
];

/** A piece count row. A bar with one block for every piece, grouped by stage (dashed for made, plain for bisque fired, primary for glazed, solid for finished), a legend that gives every stage as a word and a number, and a line with the total and how many are finished. Counts are props. */
const KilnCountRow = React.forwardRef<HTMLDivElement, KilnCountRowProps>(({ counts, className, ...props }, ref) => {
  const total = counts.made + counts.bisqued + counts.glazed + counts.finished;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{KINDS.flatMap((k) => Array.from({ length: counts[k.key] }, (_, i) => <span key={`${k.key}${i}`} className={cn("block h-4 w-4 rounded-md border-2", k.bar)} />))}</div>
      <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-0.5">{KINDS.map((k) => <li key={k.key} className="flex items-center justify-between text-xs text-foreground"><span>{k.label}</span><span className="font-semibold">{counts[k.key]}</span></li>)}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{total === 0 ? "No pieces yet" : `${plural(total, "piece")}, ${counts.finished} finished`}</p>
    </div>
  );
});
KilnCountRow.displayName = "KilnCountRow";

export { KilnCountRow };
