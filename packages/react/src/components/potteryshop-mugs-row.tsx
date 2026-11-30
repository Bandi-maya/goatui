"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopMugsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Mug sizes with the mugs in stock. */
  sizes: PotteryshopMugSize[];
}

export interface PotteryshopMugSize {
  id: string;
  /** Size as written, such as Medium. */
  label: string;
  /** Mugs in stock. */
  mugs: number;
}

/** A mugs in stock row. A line for each size with a small mug mark for each mug in stock and the count, and a line in words (Mugs 3 sizes, 17 mugs, most Medium). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopMugsRow = React.forwardRef<HTMLDivElement, PotteryshopMugsRowProps>(({ sizes, className, ...props }, ref) => {
  const total = sizes.reduce((a, s) => a + s.mugs, 0);
  const top = Math.max(0, ...sizes.map((s) => s.mugs));
  const most = sizes.find((s) => s.mugs === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{sizes.map((s) => (<li key={s.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-16 shrink-0">{s.label}</span><span className="flex flex-1 flex-wrap gap-x-3 gap-y-1.5">{Array.from({ length: Math.min(s.mugs, 10) }, (_, i) => (<span key={i} className="relative block h-4 w-4 rounded-b-md border-2 border-foreground bg-foreground"><span className="absolute -right-2 top-0.5 block h-2 w-2 rounded-full border-2 border-foreground" /></span>))}</span><span className="shrink-0">{s.mugs}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sizes.length === 0 || !most || total === 0 ? "Mugs none in stock" : `Mugs ${sizes.length} ${sizes.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "mug" : "mugs"}, most ${most.label}`}</p>
    </div>
  );
});
PotteryshopMugsRow.displayName = "PotteryshopMugsRow";

export { PotteryshopMugsRow };
