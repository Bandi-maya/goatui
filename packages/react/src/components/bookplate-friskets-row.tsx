"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateFrisketsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Frisket entries, each with its count. */
  friskets: BookplateFrisket[];
}

export interface BookplateFrisket {
  id: string;
  /** Frisket type as written, such as Paper. */
  label: string;
  /** Friskets in stock. */
  stock: number;
}

/** A friskets row. A frisket frame with its window for each type with its count, the most solid, and a line in words (Friskets 3 types, 5 friskets, most Paper). Counts are props from the bench, display only, nothing is advised. */
const BookplateFrisketsRow = React.forwardRef<HTMLDivElement, BookplateFrisketsRowProps>(({friskets, className, ...props }, ref) => {
  const total = friskets.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...friskets.map((x) => x.stock));
  const most = friskets.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{friskets.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><rect x="3" y="4" width="14" height="12" rx="1.5" fill={x === most ? "currentColor" : "none"} /><rect x="6.5" y="7" width="7" height="6" fill="none" /></svg><span>{x.stock}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{friskets.length === 0 || !most || total === 0 ? "Friskets none in stock" : `Friskets ${friskets.length} ${friskets.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "frisket" : "friskets"}, most ${most.label}`}</p>
    </div>
  );
});
BookplateFrisketsRow.displayName = "BookplateFrisketsRow";

export { BookplateFrisketsRow };
