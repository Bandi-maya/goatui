"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerKaratRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items counted by gold purity. */
  bands: PawnbrokerPurity[];
}

export interface PawnbrokerPurity {
  id: string;
  /** Purity as written, such as 22K. */
  label: string;
  /** Items at this purity. */
  items: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A gold purity row. A bar for each purity with the label and the item count, and a line in words (Karat 3 bands, 9 items in all). Counts are props from the desk, nothing is advised. */
const PawnbrokerKaratRow = React.forwardRef<HTMLDivElement, PawnbrokerKaratRowProps>(({ bands, className, ...props }, ref) => {
  const top = Math.max(1, ...bands.map((b) => b.items));
  const total = bands.reduce((a, b) => a + b.items, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{bands.map((b) => (<li key={b.id} className="flex items-center gap-2"><span className="w-10 shrink-0">{b.label}</span><span className="flex-1"><span className="block h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${Math.max(4, (b.items / top) * 100)}%` }} /></span><span className="w-6 shrink-0 text-right">{b.items}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bands.length === 0 ? "Karat none listed" : `Karat ${plural(bands.length, "band")}, ${plural(total, "item")} in all`}</p>
    </div>
  );
});
PawnbrokerKaratRow.displayName = "PawnbrokerKaratRow";

export { PawnbrokerKaratRow };
