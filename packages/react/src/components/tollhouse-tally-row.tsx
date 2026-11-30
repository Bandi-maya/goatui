"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseTallyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Crossings counted. */
  crossings: number;
}


/** A gate tally row. Groups of five strokes, four upright and one across, with a part group for the rest, and a line in words (Tally 17 crossings). The count is a prop from the booth, display only, nothing is advised. */
const TollhouseTallyRow = React.forwardRef<HTMLDivElement, TollhouseTallyRowProps>(({ crossings, className, ...props }, ref) => {
  const full = Math.floor(crossings / 5);
  const rest = crossings % 5;
  const group = (n: number, across: boolean, k: number) => (
    <svg key={k} aria-hidden viewBox="0 0 28 24" className="h-7 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">{Array.from({ length: n }, (_, i) => (<path key={i} d={`M${5 + i * 6} 3v18`} />))}{across ? <path d="M2 19L26 5" /> : null}</svg>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1 text-foreground">{Array.from({ length: Math.min(full, 12) }, (_, i) => group(4, true, i))}{rest > 0 ? group(rest, false, 99) : null}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Tally ${crossings} ${crossings === 1 ? "crossing" : "crossings"}`}</p>
    </div>
  );
});
TollhouseTallyRow.displayName = "TollhouseTallyRow";

export { TollhouseTallyRow };
