"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopBarsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Two-line control bars in stock. */
  twoLine: number;
  /** Four-line control bars in stock. */
  fourLine: number;
}


/** A control bars row. Two tiles, a bar with two lines and a bar with four lines drawn as ticks, each with its count and word, and a line in words (Bars 8 two-line, 3 four-line). Counts are props from the counter, display only, nothing is advised. */
const KiteshopBarsRow = React.forwardRef<HTMLDivElement, KiteshopBarsRowProps>(({ twoLine, fourLine, className, ...props }, ref) => {
  const tile = (lines: number, n: number, word: string) => (
    <li className="flex flex-col items-center gap-1 rounded-md border-2 border-foreground bg-card py-2"><svg aria-hidden viewBox="0 0 40 24" className="h-8 w-12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 18h32" />{Array.from({ length: lines }, (_, i) => (<path key={i} d={`M${20 + (i - (lines - 1) / 2) * 7} 18V4`} />))}</svg><span>{n}</span><span>{word}</span></li>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-2 gap-2 text-xs font-bold tabular-nums text-foreground">{tile(2, twoLine, "two-line")}{tile(4, fourLine, "four-line")}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bars ${twoLine} two-line, ${fourLine} four-line`}</p>
    </div>
  );
});
KiteshopBarsRow.displayName = "KiteshopBarsRow";

export { KiteshopBarsRow };
