"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpinCardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Card balance. */
  balance: number;
  /** Price of one wash. */
  washPrice: number;
  /** Price of one dry. */
  dryPrice: number;
  /** Currency symbol. */
  currency?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A wash card row. The balance and what it covers worked from the prices (Balance $6.50, 2 washes or 3 dries). The frame turns to the warning token when the balance cannot cover one wash. Balance and prices are props from the shop, nothing is added or charged. */
const SpinCardRow = React.forwardRef<HTMLDivElement, SpinCardRowProps>(({ balance, washPrice, dryPrice, currency = "$", className, ...props }, ref) => {
  const washes = washPrice > 0 ? Math.floor(balance / washPrice) : 0;
  const dries = dryPrice > 0 ? Math.floor(balance / dryPrice) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[washes === 0 ? "warning" : "plain"], className)} {...props}>
      <p className="text-xs text-muted-foreground">Wash card</p>
      <p className="text-lg font-semibold text-foreground">{money(balance, currency)}</p>
      <p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{washes === 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{`Balance ${money(balance, currency)}, ${plural(washes, "wash").replace("washs", "washes")} or ${plural(dries, "dry").replace("drys", "dries")}`}</p>
    </div>
  );
});
SpinCardRow.displayName = "SpinCardRow";

export { SpinCardRow };
