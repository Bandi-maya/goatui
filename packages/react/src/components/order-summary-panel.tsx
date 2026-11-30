"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const money = (n: number, currency: string, locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
export interface SummaryLine { id: string; label: string; amount: number; /** Shows the amount as a deduction. */ discount?: boolean; /** Text shown instead of the amount, e.g. "Free". */ text?: string }
export interface OrderSummaryPanelProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  lines: SummaryLine[];
  total: number;
  /** Controlled promo code text. */
  promoCode: string;
  onPromoCodeChange: (value: string) => void;
  onApplyPromo: (code: string) => void;
  promoError?: string | null;
  promoApplying?: boolean;
  onCheckout?: () => void;
  checkoutLabel?: string;
  currency?: string;
  locale?: string;
}

/** Order summary with lines, a promo code field and the total. */
export const OrderSummaryPanel = React.forwardRef<HTMLElement, OrderSummaryPanelProps>(({ lines, total, promoCode, onPromoCodeChange, onApplyPromo, promoError, promoApplying, onCheckout, checkoutLabel = "Checkout", currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const id = React.useId();
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (promoCode.trim() && !promoApplying) onApplyPromo(promoCode.trim()); };
  return (
    <aside ref={ref as React.Ref<HTMLDivElement>} aria-label={label ?? "Order summary"} className={cn("box-border grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <h3 className="m-0 text-sm font-semibold text-foreground">Order summary</h3>
      <dl className="m-0 grid gap-1.5 text-sm">
        {lines.map((l) => <div key={l.id} className="flex justify-between gap-2"><dt className="text-muted-foreground">{l.label}</dt><dd className={cn("m-0 tabular-nums", l.discount ? "text-success" : "text-foreground")}>{l.text ?? (l.discount ? "-" : "") + money(Math.abs(l.amount), currency, locale)}</dd></div>)}
      </dl>
      <form onSubmit={submit} className="grid gap-1">
        <label htmlFor={id} className="text-xs font-medium text-muted-foreground">Promo code</label>
        <div className="flex gap-2"><input id={id} value={promoCode} aria-invalid={promoError ? true : undefined} aria-describedby={`${id}-err`} onChange={(e) => onPromoCodeChange(e.target.value)} className="box-border h-9 min-w-0 flex-1 rounded-md border border-border bg-background px-3 text-sm uppercase text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><button type="submit" disabled={!promoCode.trim() || promoApplying} className="h-9 appearance-none rounded-md border border-border bg-transparent px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{promoApplying ? "Applying" : "Apply"}</button></div>
        <p id={`${id}-err`} role="alert" className="m-0 min-h-4 text-xs text-destructive">{promoError ?? ""}</p>
      </form>
      <div className="flex items-baseline justify-between border-t border-border pt-3"><span className="text-sm font-semibold text-foreground">Total</span><span className="text-xl font-bold tabular-nums text-foreground">{money(total, currency, locale)}</span></div>
      {onCheckout && <button type="button" onClick={onCheckout} className="h-10 appearance-none rounded-lg border-0 bg-primary text-sm font-semibold text-primary-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{checkoutLabel}</button>}
    </aside>
  );
});
OrderSummaryPanel.displayName = "OrderSummaryPanel";
