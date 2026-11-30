"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp, focusRing, fmtMoney, useControllable } from "../lib/event-utils";

export interface TicketTierSelectorRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  name: string;
  price: number;
  description?: string;
  currency?: string;
  max?: number;
  soldOut?: boolean;
  quantity?: number;
  defaultQuantity?: number;
  onQuantityChange?: (quantity: number) => void;
}

const step = cn("grid size-11 place-items-center rounded-full bg-secondary text-lg font-semibold text-secondary-foreground disabled:opacity-40", focusRing);

/** A ticket tier with a quantity stepper. A sold out tier has no stepper and says so. */
const TicketTierSelectorRow = React.forwardRef<HTMLDivElement, TicketTierSelectorRowProps>(({ name, price, description, currency = "$", max = 8, soldOut = false, quantity, defaultQuantity = 0, onQuantityChange, className, ...props }, ref) => {
  const [q, setQ] = useControllable(quantity, defaultQuantity, onQuantityChange);
  const n = clamp(q, 0, max);
  return (
    <div ref={ref} role="group" aria-label={`${name} tickets`} className={cn("flex w-full max-w-[460px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-semibold">{name} · {fmtMoney(price, currency)}</p>
        {description ? <p className="text-muted-foreground">{description}</p> : null}
      </div>
      {soldOut ? <span className="text-sm font-semibold">Sold out</span> : (
        <div className="flex items-center gap-1">
          <button type="button" className={step} disabled={n <= 0} onClick={() => setQ(n - 1)} aria-label={`Remove one ${name} ticket`}>-</button>
          <output aria-label={`${name} quantity`} className="w-6 text-center tabular-nums">{n}</output>
          <button type="button" className={step} disabled={n >= max} onClick={() => setQ(n + 1)} aria-label={`Add one ${name} ticket`}>+</button>
        </div>
      )}
    </div>
  );
});
TicketTierSelectorRow.displayName = "TicketTierSelectorRow";

export { TicketTierSelectorRow };
