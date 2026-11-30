"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchMendsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Mend entries, each with its count. */
  kinds: CobblerbenchMend[];
}

export interface CobblerbenchMend {
  id: string;
  /** Mend type as written, such as Resole. */
  label: string;
  /** Mends of this type. */
  mends: number;
}

/** A mends row. A bar for each mend type, drawn across and as long as its mends with the name beside it, the largest solid, and a line in words (Mends 4 types, 15 mends, most Resole). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchMendsRow = React.forwardRef<HTMLDivElement, CobblerbenchMendsRowProps>(({kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, x) => a + x.mends, 0);
  const top = Math.max(0, ...kinds.map((x) => x.mends));
  const most = kinds.find((x) => x.mends === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{kinds.map((x) => (<li key={x.id} className="flex items-center gap-2"><span className="w-20 shrink-0 truncate">{x.label}</span><span className={cn("block h-4 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ width: `${Math.max(8, top ? (x.mends / top) * 60 : 8)}%` }} /><span className="ml-auto">{x.mends}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Mends none booked" : `Mends ${kinds.length} ${kinds.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "mend" : "mends"}, most ${most.label}`}</p>
    </div>
  );
});
CobblerbenchMendsRow.displayName = "CobblerbenchMendsRow";

export { CobblerbenchMendsRow };
