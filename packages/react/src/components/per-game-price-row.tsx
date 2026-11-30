"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PerGamePriceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price per game and person. */
  price: number;
  /** Games in the booking. */
  games: number;
  /** People bowling. */
  people: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Price band text, for example Off peak. */
  band?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A per game price row. The price per game and person with an optional band, and the line in words (3 games x 4 people x $5.50, $66.00 in total). Arithmetic only on the given numbers, nothing is charged. */
const PerGamePriceRow = React.forwardRef<HTMLDivElement, PerGamePriceRowProps>(({ price, games, people, currency = "$", band, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{money(price, currency)} per game</p>{band && <p className="text-xs text-muted-foreground">{band}</p>}</div>
    <p className="text-xs text-muted-foreground">{games} {games === 1 ? "game" : "games"} x {people} {people === 1 ? "person" : "people"} x {money(price, currency)}</p>
    <p className="text-xs font-semibold text-foreground">{money(price * games * people, currency)} in total</p>
  </div>
));
PerGamePriceRow.displayName = "PerGamePriceRow";

export { PerGamePriceRow };
