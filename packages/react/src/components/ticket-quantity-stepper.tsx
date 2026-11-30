"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface TicketQuantityStepperProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  min?: number;
  max?: number;
  unitPrice: number;
  /** Fee per ticket. */
  feePerTicket?: number;
  currency?: string;
  locale?: string;
}

/** Quantity stepper with the subtotal, fee line and total. */
export const TicketQuantityStepper = React.forwardRef<HTMLDivElement, TicketQuantityStepperProps>(({ quantity, onQuantityChange, min = 1, max = 8, unitPrice, feePerTicket = 0, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const m = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const lid = React.useId();
  const btn = "box-border grid h-9 w-9 appearance-none place-items-center rounded-full border border-border bg-transparent p-0 text-lg text-foreground transition-transform active:scale-95 disabled:opacity-40 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-xs gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <span id={lid} className="text-sm font-semibold text-foreground">{label ?? "Tickets"}</span>
        <div role="group" aria-labelledby={lid} className="flex items-center gap-2">
          <button type="button" aria-label="Fewer tickets" disabled={quantity <= min} onClick={() => onQuantityChange(quantity - 1)} className={btn}>{"\u2212"}</button>
          <span aria-live="polite" className="min-w-6 text-center text-base font-bold tabular-nums text-foreground">{quantity}</span>
          <button type="button" aria-label="More tickets" disabled={quantity >= max} onClick={() => onQuantityChange(quantity + 1)} className={btn}>+</button>
        </div>
      </div>
      <dl className="m-0 grid gap-1 text-xs tabular-nums text-muted-foreground">
        <div className="flex justify-between"><dt>{quantity} x {m(unitPrice)}</dt><dd className="m-0">{m(quantity * unitPrice)}</dd></div>
        {feePerTicket > 0 && <div className="flex justify-between"><dt>Service fee ({m(feePerTicket)} each)</dt><dd className="m-0">{m(quantity * feePerTicket)}</dd></div>}
        <div className="flex justify-between border-t border-border pt-1 text-sm font-semibold text-foreground"><dt>Total</dt><dd className="m-0">{m(quantity * (unitPrice + feePerTicket))}</dd></div>
      </dl>
      {quantity >= max && <p role="status" className="m-0 text-xs text-muted-foreground">Limit of {max} per order</p>}
    </div>
  );
});
TicketQuantityStepper.displayName = "TicketQuantityStepper";
