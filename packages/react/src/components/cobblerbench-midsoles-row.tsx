"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchMidsolesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Midsole entries, each with its count. */
  midsoles: CobblerbenchMidsole[];
}

export interface CobblerbenchMidsole {
  id: string;
  /** Material as written, such as Leather. */
  label: string;
  /** Sheets in stock. */
  sheets: number;
}

/** A midsoles row. A sheet for each material with its count, the most solid, and a line in words (Midsoles 3 materials, 10 sheets, most Leather). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchMidsolesRow = React.forwardRef<HTMLDivElement, CobblerbenchMidsolesRowProps>(({midsoles, className, ...props }, ref) => {
  const total = midsoles.reduce((a, x) => a + x.sheets, 0);
  const top = Math.max(0, ...midsoles.map((x) => x.sheets));
  const most = midsoles.find((x) => x.sheets === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{midsoles.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M4 16 L7 8 H20 L17 16 Z" /></svg><span>{x.sheets}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{midsoles.length === 0 || !most || total === 0 ? "Midsoles none in stock" : `Midsoles ${midsoles.length} ${midsoles.length === 1 ? "material" : "materials"}, ${total} ${total === 1 ? "sheet" : "sheets"}, most ${most.label}`}</p>
    </div>
  );
});
CobblerbenchMidsolesRow.displayName = "CobblerbenchMidsolesRow";

export { CobblerbenchMidsolesRow };
