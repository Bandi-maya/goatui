"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { compact } from "../lib/game-utils";

export interface CurrencyBalancePillProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  amount: number;
  /** Currency name, for example "Gems". */
  currency: string;
  icon?: React.ReactNode;
  /** Opens a store or top-up when given. */
  onAdd?: () => void;
}

/** An in-game currency balance. Large numbers are shortened visually but read in full. */
const CurrencyBalancePill = React.forwardRef<HTMLSpanElement, CurrencyBalancePillProps>(({ amount, currency, icon, onAdd, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-3 text-sm font-bold text-card-foreground", onAdd ? "pr-1" : "pr-3", className)} {...props}>
    {icon ? <span aria-hidden="true">{icon}</span> : null}
    <span aria-label={`${amount.toLocaleString("en-US")} ${currency}`} className="tabular-nums"><span aria-hidden="true">{compact(amount)}</span></span>
    {onAdd ? <button type="button" aria-label={`Get more ${currency}`} onClick={onAdd} className="grid size-11 place-items-center rounded-full text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">+</span></button> : null}
  </span>
));
CurrencyBalancePill.displayName = "CurrencyBalancePill";

export { CurrencyBalancePill };
