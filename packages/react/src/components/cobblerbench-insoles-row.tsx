"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchInsolesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Insole entries, each with its count. */
  insoles: CobblerbenchInsole[];
}

export interface CobblerbenchInsole {
  id: string;
  /** EU size as a number, such as 42. */
  eu: number;
  /** Pairs in stock. */
  stock: number;
}

/** An insoles row. An insole for each size drawn bigger for a bigger size with the count under it, and a line in words (Insoles 4 sizes, 11 pairs, biggest 46). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchInsolesRow = React.forwardRef<HTMLDivElement, CobblerbenchInsolesRowProps>(({insoles, className, ...props }, ref) => {
  const total = insoles.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...insoles.map((x) => x.eu));
  const most = insoles.find((x) => x.eu === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{insoles.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="shrink-0" preserveAspectRatio="none" style={{ width: "18px", height: `${Math.max(16, top ? (x.eu / top) * 44 : 16)}px` }} fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M12 2 C7 2 5.5 6 6.5 10 C7.5 14 6.5 17 8 20.5 C9 22.5 15 22.5 16 20.5 C17.5 17 16.5 14 17.5 10 C18.5 6 17 2 12 2 Z" /></svg><span>{x.stock}</span><span>{x.eu}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{insoles.length === 0 || !most || total === 0 ? "Insoles none in stock" : `Insoles ${insoles.length} ${insoles.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "pair" : "pairs"}, biggest ${most.eu}`}</p>
    </div>
  );
});
CobblerbenchInsolesRow.displayName = "CobblerbenchInsolesRow";

export { CobblerbenchInsolesRow };
