"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";


/* Roving radio helper: arrow keys move the choice and focus. */
function useRadioKeys<T extends string>(ids: T[], value: T | null, onChange: (v: T) => void, disabled: (id: T) => boolean = () => false) {
  const refs = React.useRef<(HTMLElement | null)[]>([]);
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    for (let step = 1; step <= ids.length; step++) {
      const j = (i + d * step + ids.length * step) % ids.length;
      if (!disabled(ids[j])) { onChange(ids[j]); refs.current[j]?.focus(); return; }
    }
  };
  const tab = (i: number) => (value === ids[i] || (value === null && ids.findIndex((x) => !disabled(x)) === i) ? 0 : -1);
  return { refs, onKeyDown, tab };
}
export type RefundMethod = "original" | "store-credit";

export interface RefundMethodChooserProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  /** Refund total. */
  amount: number;
  /** Store credit bonus as a percent. 10 means 10% extra. Omit for none. */
  bonusPercent?: number;
  /** Text such as "to Visa ending 4242". */
  originalDetail?: string;
  /** Text such as "1 to 3 business days". */
  originalEta?: string;
  value: RefundMethod | null;
  onValueChange: (next: RefundMethod) => void;
  currency?: string;
  locale?: string;
}

/** Choose a refund to the original payment or store credit with a bonus. Shows the amount each way. */
export const RefundMethodChooser = React.forwardRef<HTMLDivElement, RefundMethodChooserProps>(({ amount, bonusPercent = 0, originalDetail, originalEta, value, onValueChange, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const money = new Intl.NumberFormat(locale, { style: "currency", currency });
  const credit = Math.round(amount * (1 + bonusPercent / 100) * 100) / 100;
  const ids: RefundMethod[] = ["original", "store-credit"];
  const k = useRadioKeys<RefundMethod>(ids, value, onValueChange);
  const row = (id: RefundMethod, i: number, title: string, sub: string, amt: number, tag?: string) => (
    <button key={id} ref={(el) => { k.refs.current[i] = el; }} type="button" role="radio" aria-checked={value === id} tabIndex={k.tab(i)} onClick={() => onValueChange(id)} onKeyDown={(e) => k.onKeyDown(e, i)} className={cn("box-border flex w-full appearance-none items-center justify-between gap-3 rounded-xl border bg-card px-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === id ? "border-primary" : "border-border hover:bg-muted")}>
      <span className="grid gap-0.5"><span className="flex items-center gap-2 text-sm font-semibold text-foreground">{title}{tag && <span className="rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-semibold text-success">{tag}</span>}</span><span className="text-xs text-muted-foreground">{sub}</span></span>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{money.format(amt)}</span>
    </button>
  );
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Refund method"} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      {row("original", 0, "Original payment", [originalDetail, originalEta].filter(Boolean).join(", ") || "Back to how you paid", amount)}
      {row("store-credit", 1, "Store credit", "Instant, never expires", credit, bonusPercent > 0 ? `+${bonusPercent}% bonus` : undefined)}
    </div>
  );
});
RefundMethodChooser.displayName = "RefundMethodChooser";
