"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerStonesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stone kinds with their counts. */
  stones: PawnbrokerStone[];
}

export interface PawnbrokerStone {
  id: string;
  /** Stone kind as written. */
  label: string;
  /** Stones of this kind. */
  count: number;
  /** True when the stones are mounted in a piece. */
  set: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A stones row. A gem shape for each kind, solid with the word set when mounted and an outline with the word loose when not, with the count, and a line in words (Stones 3 kinds, 14 in all, 9 set, 5 loose). Counts are props from the desk, nothing is advised. */
const PawnbrokerStonesRow = React.forwardRef<HTMLDivElement, PawnbrokerStonesRowProps>(({ stones, className, ...props }, ref) => {
  const total = stones.reduce((a, s) => a + s.count, 0);
  const nSet = stones.filter((s) => s.set).reduce((a, s) => a + s.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{stones.map((s) => (<li key={s.id} className="flex flex-col items-center gap-0.5 text-xs font-bold tabular-nums text-foreground"><svg viewBox="0 0 24 24" className="h-7 w-7" fill={s.set ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M6 3h12l4 6-10 12L2 9z" /><path d="M2 9h20" fill="none" /></svg><span>{s.label}</span><span>{`${s.count} ${s.set ? "set" : "loose"}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{stones.length === 0 ? "Stones none listed" : `Stones ${plural(stones.length, "kind")}, ${total} in all, ${nSet} set, ${total - nSet} loose`}</p>
    </div>
  );
});
PawnbrokerStonesRow.displayName = "PawnbrokerStonesRow";

export { PawnbrokerStonesRow };
