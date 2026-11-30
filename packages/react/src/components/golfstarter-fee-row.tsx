"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterFeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Green fee for one player. */
  fee: number;
  /** Players in the group. */
  players: number;
  /** Extras on the round. */
  extras?: GolfstarterLine[];
  /** Currency symbol. */
  currency?: string;
}

export interface GolfstarterLine {
  id: string;
  /** Extra as written. */
  label: string;
  /** Price for one. */
  price: number;
  /** How many. */
  qty: number;
}
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A green fee row. One line for the players at the fee and one for each extra, each with a count chip and an amount at the right, and a total, with a line in words (4 players at $30.00, extras $24.00, total $144.00). Extras are each price times its count. Prices are props from the hut, nothing is charged. */
const GolfstarterFeeRow = React.forwardRef<HTMLDivElement, GolfstarterFeeRowProps>(({ fee, players, extras = [], currency = "$", className, ...props }, ref) => {
  const ex = extras.reduce((a, l) => a + l.qty * l.price, 0);
  const rows: [string, number, number][] = [["Green fee", players, fee * players], ...extras.map((l): [string, number, number] => [l.label, l.qty, l.qty * l.price])];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{rows.map(([t, q, v], i) => (<li key={i} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="flex-1">{t}</span><span className="rounded-md border-2 border-foreground px-1.5 text-xs font-bold">{`x${q}`}</span><span className="w-16 text-right">{money(v, currency)}</span></li>))}</ul>
      <div aria-hidden className="mt-1 flex items-center justify-between rounded-md bg-foreground px-2 py-1 text-xs font-bold text-card"><span>Total</span><span>{money(fee * players + ex, currency)}</span></div>
      <p role="status" className="sr-only">{`${plural(players, "player")} at ${money(fee, currency)}, extras ${money(ex, currency)}, total ${money(fee * players + ex, currency)}`}</p>
    </div>
  );
});
GolfstarterFeeRow.displayName = "GolfstarterFeeRow";

export { GolfstarterFeeRow };
