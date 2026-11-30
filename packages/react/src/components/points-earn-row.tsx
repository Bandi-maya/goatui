"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PointsEarnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Order total the points are earned on. */
  spend: number;
  /** Points per currency unit, from the scheme. */
  rate: number;
  /** Bonus points on top, from the scheme. */
  bonus?: number;
  /** Points balance before this order. */
  balance?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A loyalty points earn row. The spend, the rate, any bonus, the points earned in words (You earn 120 points) and the balance after. Whole points only, the scheme is a prop and nothing is credited. */
const PointsEarnRow = React.forwardRef<HTMLDivElement, PointsEarnRowProps>(({ spend, rate, bonus = 0, balance, currency = "$", className, ...props }, ref) => {
  const base = Math.floor(spend * rate);
  const total = base + bonus;
  const pts = (n: number) => `${n} ${n === 1 ? "point" : "points"}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", total > 0 ? "border-success" : "border-border", className)} {...props}>
      <p role="status" className="text-sm font-semibold text-foreground">{total > 0 ? `You earn ${pts(total)}` : "No points on this order"}</p>
      <p className="text-xs text-muted-foreground">{pts(base)} on {money(spend, currency)} at {rate} per {currency}1{bonus > 0 ? `, plus ${pts(bonus)} bonus` : ""}</p>
      {balance !== undefined && <p className="text-xs text-muted-foreground">Balance after: {pts(balance + total)}</p>}
    </div>
  );
});
PointsEarnRow.displayName = "PointsEarnRow";

export { PointsEarnRow };
