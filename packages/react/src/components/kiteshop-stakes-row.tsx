"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopStakesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stake types with the stakes in stock. */
  types: KiteshopStake[];
}

export interface KiteshopStake {
  id: string;
  /** Type as written, such as Sand. */
  label: string;
  /** Stakes in stock. */
  stakes: number;
}

/** A ground stakes row. A pointed stake for each type with its height following the count and the largest solid, and a line in words (Stakes 3 types, 30 stakes, most Sand). Counts are props from the counter, display only, nothing is advised. */
const KiteshopStakesRow = React.forwardRef<HTMLDivElement, KiteshopStakesRowProps>(({ types, className, ...props }, ref) => {
  const total = types.reduce((a, t) => a + t.stakes, 0);
  const top = Math.max(0, ...types.map((t) => t.stakes));
  const most = types.find((t) => t.stakes === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{types.map((t) => (<li key={t.id} className="flex flex-col items-center gap-1"><span>{t.stakes}</span><svg aria-hidden viewBox="0 0 16 40" className="w-4" style={{ height: `${Math.max(14, top ? (t.stakes / top) * 56 : 14)}px` }} preserveAspectRatio="none" fill={t === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 2h10v26L8 38 3 28z" vectorEffect="non-scaling-stroke" /></svg><span>{t.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{types.length === 0 || !most || total === 0 ? "Stakes none in stock" : `Stakes ${types.length} ${types.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "stake" : "stakes"}, most ${most.label}`}</p>
    </div>
  );
});
KiteshopStakesRow.displayName = "KiteshopStakesRow";

export { KiteshopStakesRow };
