"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopPlatesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Plate diameters with the plates in the stack. */
  stacks: PotteryshopPlateStack[];
}

export interface PotteryshopPlateStack {
  id: string;
  /** Diameter as written, such as 20 cm. */
  label: string;
  /** Plates in the stack. */
  plates: number;
}

/** A plate stacks row. A stack of flat bars for each diameter, one bar for each plate, with the diameter under it and the count over it, and a line in words (Plates 3 stacks, 19 plates, tallest 20 cm). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopPlatesRow = React.forwardRef<HTMLDivElement, PotteryshopPlatesRowProps>(({ stacks, className, ...props }, ref) => {
  const total = stacks.reduce((a, s) => a + s.plates, 0);
  const top = Math.max(0, ...stacks.map((s) => s.plates));
  const tallest = stacks.find((s) => s.plates === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around text-xs font-bold tabular-nums text-foreground">{stacks.map((s) => (<li key={s.id} className="flex flex-col items-center gap-1"><span>{s.plates}</span><span className="flex min-h-4 flex-col-reverse items-center gap-0.5">{Array.from({ length: Math.min(s.plates, 10) }, (_, i) => (<span key={i} className="block h-1.5 rounded-full border-2 border-foreground bg-card" style={{ width: `${44 + Math.min(parseInt(s.label, 10) || 20, 40)}px` }} />))}</span><span>{s.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{stacks.length === 0 || !tallest || total === 0 ? "Plates none stacked" : `Plates ${stacks.length} ${stacks.length === 1 ? "stack" : "stacks"}, ${total} ${total === 1 ? "plate" : "plates"}, tallest ${tallest.label}`}</p>
    </div>
  );
});
PotteryshopPlatesRow.displayName = "PotteryshopPlatesRow";

export { PotteryshopPlatesRow };
