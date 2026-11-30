"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandTurnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Quarter turns applied to each spoke, below zero for looser. */
  moves: number[];
}

const num = (n: number) => Number(n.toFixed(2));

/** A spoke turns row. One bar per move rising for tighter and falling for looser around a centre line, and a line in words (6 moves, 4 tighter, 2 looser, net 1 turn). The net is the sum of quarter turns over four. Moves are props from the stand, nothing is advised. */
const TruestandTurnRow = React.forwardRef<HTMLDivElement, TruestandTurnRowProps>(({ moves, className, ...props }, ref) => {
  const tight = moves.filter((m) => m > 0).length;
  const loose = moves.filter((m) => m < 0).length;
  const net = moves.reduce((a, b) => a + b, 0) / 4;
  const top = Math.max(...moves.map((m) => Math.abs(m)), 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative flex h-16 items-center gap-1"><span className="absolute inset-x-0 top-1/2 h-0.5 bg-foreground" />{moves.map((m, i) => (<span key={i} className="relative h-full flex-1"><span className={cn("absolute inset-x-0 rounded-md border-2 border-foreground", m > 0 ? "bg-foreground" : "border-dashed bg-card")} style={m >= 0 ? { bottom: "50%", height: `${(m / top) * 50}%` } : { top: "50%", height: `${(-m / top) * 50}%` }} /></span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${moves.length} moves, ${tight} tighter, ${loose} looser, net ${num(net)} ${net === 1 ? "turn" : "turns"}`}</p>
    </div>
  );
});
TruestandTurnRow.displayName = "TruestandTurnRow";

export { TruestandTurnRow };
