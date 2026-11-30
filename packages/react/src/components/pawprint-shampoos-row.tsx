"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintShampoosRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shampoo kinds with the bottles in stock. */
  kinds: PawprintShampoo[];
}

export interface PawprintShampoo {
  id: string;
  /** Kind as written, such as Oatmeal. */
  label: string;
  /** Bottles in stock. */
  bottles: number;
}

/** A shampoos row. A bottle for each kind with its height following the count and the largest solid, and a line in words (Shampoos 3 kinds, 14 bottles, most Oatmeal). Counts are props from the shelf, display only, nothing is advised. */
const PawprintShampoosRow = React.forwardRef<HTMLDivElement, PawprintShampoosRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.bottles, 0);
  const top = Math.max(0, ...kinds.map((k) => k.bottles));
  const most = kinds.find((k) => k.bottles === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{kinds.map((k) => (<li key={k.id} className="flex flex-col items-center gap-1"><span>{k.bottles}</span><span className="flex flex-col items-center" style={{ height: `${Math.max(20, top ? (k.bottles / top) * 56 : 20)}px` }}><span className="block h-1.5 w-3 rounded-sm border-2 border-foreground bg-card" /><span className={cn("block w-6 flex-1 rounded-md border-2 border-foreground", k === most ? "bg-foreground" : "bg-card")} /></span><span>{k.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Shampoos none in stock" : `Shampoos ${kinds.length} ${kinds.length === 1 ? "kind" : "kinds"}, ${total} ${total === 1 ? "bottle" : "bottles"}, most ${most.label}`}</p>
    </div>
  );
});
PawprintShampoosRow.displayName = "PawprintShampoosRow";

export { PawprintShampoosRow };
