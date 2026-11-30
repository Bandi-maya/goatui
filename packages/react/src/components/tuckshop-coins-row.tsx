"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopCoinsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Coins in the till by denomination. */
  coins: TuckshopCoin[];
  /** Currency symbol shown before each amount. Defaults to $. */
  currency?: string;
}

export interface TuckshopCoin {
  id: string;
  /** Denomination as written. */
  label: string;
  /** Value of one coin. */
  value: number;
  /** Coins in the till. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A till coins row. A round coin for each denomination with its count in a tag under it, and a line in words (Coins 4 kinds, $23.60 in all). Counts are props from the desk, nothing is advised. */
const TuckshopCoinsRow = React.forwardRef<HTMLDivElement, TuckshopCoinsRowProps>(({ coins, currency = "$", className, ...props }, ref) => {
  const total = coins.reduce((a, c) => a + c.value * c.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{coins.map((c) => (<li key={c.id} className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-foreground">{c.label}</span><span className="rounded-md border-2 border-foreground px-1.5">{`x ${c.count}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{coins.length === 0 ? "Coins none in the till" : `Coins ${plural(coins.length, "kind")}, ${money(total, currency)} in all`}</p>
    </div>
  );
});
TuckshopCoinsRow.displayName = "TuckshopCoinsRow";

export { TuckshopCoinsRow };
