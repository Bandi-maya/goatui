"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerCardsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hire card numbers lent out. */
  lent: string[];
  /** Hire card numbers handed back. */
  returned: string[];
}


/** A hire cards row. A numbered chip for each lent card, solid with a tick when handed back and dashed when still out, and a line in words (Cards 3 of 5 returned, 2 out, or All 5 cards returned). Numbers are props from the tent, nothing is advised. */
const OrienteerCardsRow = React.forwardRef<HTMLDivElement, OrienteerCardsRowProps>(({ lent, returned, className, ...props }, ref) => {
  const n = lent.filter((c) => returned.includes(c)).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{lent.map((c) => (<li key={c} className={cn("inline-flex items-center gap-1 rounded-md border-2 border-foreground px-2 py-0.5 text-xs font-bold tabular-nums", returned.includes(c) ? "bg-foreground text-card" : "border-dashed text-foreground")}>{returned.includes(c) ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{c}</li>))}</ul>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{n >= lent.length ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{n >= lent.length ? `All ${lent.length} cards returned` : `Cards ${n} of ${lent.length} returned, ${lent.length - n} out`}</p>
    </div>
  );
});
OrienteerCardsRow.displayName = "OrienteerCardsRow";

export { OrienteerCardsRow };
