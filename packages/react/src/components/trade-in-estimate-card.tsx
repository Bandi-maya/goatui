"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, money, pillButton, useControllable } from "../lib/mkt-utils";

export type TradeInCondition = "fair" | "good" | "excellent";

export interface TradeInEstimateCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  vehicle: string;
  /** Estimate range for the chosen condition. The parent recalculates it on change. */
  low: number;
  high: number;
  condition?: TradeInCondition;
  defaultCondition?: TradeInCondition;
  onConditionChange?: (condition: TradeInCondition) => void;
  onAccept?: () => void;
  currency?: string;
}

/** A trade-in estimate range with a condition select. It is an estimate, and the card says so. */
const TradeInEstimateCard = React.forwardRef<HTMLDivElement, TradeInEstimateCardProps>(({ vehicle, low, high, condition, defaultCondition = "good", onConditionChange, onAccept, currency = "$", className, ...props }, ref) => {
  const [c, setC] = useControllable(condition, defaultCondition, onConditionChange);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[340px]", className)} {...props}>
      <span className="text-xs text-muted-foreground">Trade-in estimate for</span>
      <strong className="block text-sm">{vehicle}</strong>
      <div role="status" className="mt-2 text-2xl font-bold tabular-nums">{money(low, currency)} to {money(high, currency)}</div>
      <label className="mt-3 block text-sm font-bold">Condition
        <select value={c} onChange={(e) => setC(e.target.value as TradeInCondition)} className={cn("mt-1 block min-h-11 w-full rounded-xl border border-border bg-secondary px-3 text-sm font-normal capitalize text-secondary-foreground", focusRing)}>
          {(["fair", "good", "excellent"] as const).map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
      </label>
      <p className="mt-2 text-xs text-muted-foreground">An estimate only. The dealer confirms the offer after an inspection.</p>
      {onAccept ? <button type="button" onClick={onAccept} className={cn(pillButton, "mt-3 w-full bg-primary text-primary-foreground")}>Request an offer</button> : null}
    </div>
  );
});
TradeInEstimateCard.displayName = "TradeInEstimateCard";

export { TradeInEstimateCard };
