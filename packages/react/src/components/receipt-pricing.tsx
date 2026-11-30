"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface ReceiptAddon {
  id: string;
  label: string;
  price: number;
}

export interface ReceiptPricingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  planName: string;
  planPrice: number;
  addons: ReceiptAddon[];
  /** Controlled selected add-on ids. */
  selected?: string[];
  defaultSelected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  currency?: string;
  receiptTitle?: string;
  checkoutLabel?: string;
  onCheckout?: (state: { ids: string[]; total: number }) => void;
}

/** Add-on checkboxes next to an itemised receipt that updates as you tick them. */
const ReceiptPricing = React.forwardRef<HTMLDivElement, ReceiptPricingProps>(
  ({ planName, planPrice, addons, selected, defaultSelected = [], onSelectedChange, currency = "$", receiptTitle = "Your order", checkoutLabel = "Checkout", onCheckout, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSelected);
    const ids = selected ?? inner;
    const chosen = addons.filter((a) => ids.includes(a.id));
    const total = planPrice + chosen.reduce((s, a) => s + a.price, 0);
    const money = (n: number) => `${currency}${n.toFixed(2)}`;
    const toggle = (id: string) => {
      const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
      setInner(next);
      onSelectedChange?.(next);
    };
    return (
      <div ref={ref} className={cn("grid gap-6 rounded-xl border border-border bg-card p-6 text-card-foreground md:grid-cols-2", className)} {...props}>
        <fieldset className="grid content-start gap-2">
          <legend className="sr-only">Add-ons</legend>
          {addons.map((a) => (
            <label key={a.id} className="flex cursor-pointer items-center gap-3 rounded-md border border-border px-3 py-2 text-sm has-[:checked]:border-primary">
              <input type="checkbox" checked={ids.includes(a.id)} onChange={() => toggle(a.id)} className="size-4 accent-[hsl(var(--goat-primary))]" />
              <span className="flex-1">{a.label}</span>
              <b className="tabular-nums">+{currency}{a.price}</b>
            </label>
          ))}
        </fieldset>
        <div className="grid content-start gap-3 rounded-lg border border-dashed border-border p-4 font-mono text-sm" aria-live="polite">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{receiptTitle}</p>
          <ul className="grid gap-1" data-lines>
            <li className="flex justify-between tabular-nums"><span>{planName}</span><b>{money(planPrice)}</b></li>
            {chosen.map((a) => (
              <li key={a.id} className="flex justify-between tabular-nums"><span>{a.label}</span><b>{money(a.price)}</b></li>
            ))}
          </ul>
          <p className="flex justify-between border-t border-border pt-2 font-semibold tabular-nums" data-total><span>Total / mo</span><span>{money(total)}</span></p>
          <Button onClick={() => onCheckout?.({ ids, total })}>{checkoutLabel}</Button>
        </div>
      </div>
    );
  }
);
ReceiptPricing.displayName = "ReceiptPricing";
export { ReceiptPricing };
