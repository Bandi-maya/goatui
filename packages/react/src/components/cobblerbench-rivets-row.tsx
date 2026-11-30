"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchRivetsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rivet entries, each with its count. */
  rivets: CobblerbenchRivet[];
}

export interface CobblerbenchRivet {
  id: string;
  /** Metal as written, such as Brass. */
  label: string;
  /** Rivets in stock. */
  stock: number;
}

/** A rivets row. A rivet for each metal with its count, the most solid, and a line in words (Rivets 3 metals, 58 rivets, most Brass). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchRivetsRow = React.forwardRef<HTMLDivElement, CobblerbenchRivetsRowProps>(({rivets, className, ...props }, ref) => {
  const total = rivets.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...rivets.map((x) => x.stock));
  const most = rivets.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{rivets.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="2.5" /></svg><span>{x.stock}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{rivets.length === 0 || !most || total === 0 ? "Rivets none in stock" : `Rivets ${rivets.length} ${rivets.length === 1 ? "metal" : "metals"}, ${total} ${total === 1 ? "rivet" : "rivets"}, most ${most.label}`}</p>
    </div>
  );
});
CobblerbenchRivetsRow.displayName = "CobblerbenchRivetsRow";

export { CobblerbenchRivetsRow };
