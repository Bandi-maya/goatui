"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightPatternsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wheel kinds with the patterns on the wall. */
  kinds: WheelwrightPattern[];
}

export interface WheelwrightPattern {
  id: string;
  /** Wheel kind as written, such as Cart. */
  label: string;
  /** Patterns on the wall. */
  patterns: number;
}

/** A wall patterns row. A pattern board hung on a peg for each wheel kind with its count, the largest solid, and a line in words (Patterns 3 kinds, 12 patterns, most Cart). Counts are props from the shop, display only, nothing is advised. */
const WheelwrightPatternsRow = React.forwardRef<HTMLDivElement, WheelwrightPatternsRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.patterns, 0);
  const top = Math.max(0, ...kinds.map((k) => k.patterns));
  const most = kinds.find((k) => k.patterns === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-2 text-xs font-bold tabular-nums">{kinds.map((k) => (<li key={k.id} className="flex min-w-0 flex-1 flex-col items-center"><span className="block h-2 w-2 rounded-full bg-foreground" /><span className={cn("flex w-full flex-col items-center rounded-md border-2 border-foreground py-2", k === most ? "bg-foreground text-background" : "bg-card text-foreground")}><span className="text-base">{k.patterns}</span><span className="max-w-full truncate px-1">{k.label}</span></span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Patterns none on the wall" : `Patterns ${kinds.length} ${kinds.length === 1 ? "kind" : "kinds"}, ${total} ${total === 1 ? "pattern" : "patterns"}, most ${most.label}`}</p>
    </div>
  );
});
WheelwrightPatternsRow.displayName = "WheelwrightPatternsRow";

export { WheelwrightPatternsRow };
