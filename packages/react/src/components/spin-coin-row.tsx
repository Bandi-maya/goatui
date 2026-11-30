"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpinCoin {
  id: string;
  /** Coin or note as written, for example 1 dollar coin. */
  label: string;
  /** True when the changer takes it. */
  accepted: boolean;
}

export interface SpinCoinRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Coins and notes the shop lists. */
  coins: SpinCoin[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A changer row. Each coin or note the shop lists with a tick and Accepted, or a cross and Not accepted on a dashed outline, and a line counting the accepted ones (3 of 5 accepted). The list is a prop from the shop's sign, nothing is checked. */
const SpinCoinRow = React.forwardRef<HTMLDivElement, SpinCoinRowProps>(({ coins, className, ...props }, ref) => {
  const n = coins.filter((c) => c.accepted).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {coins.map((c) => (
          <li key={c.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", c.accepted ? "border-border" : "border-dashed border-border text-muted-foreground")}><span className="text-sm font-semibold">{c.label}</span><span className="inline-flex items-center gap-1 font-semibold">{c.accepted ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{c.accepted ? "Accepted" : "Not accepted"}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {coins.length} accepted</p>
    </div>
  );
});
SpinCoinRow.displayName = "SpinCoinRow";

export { SpinCoinRow };
