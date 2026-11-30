"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const money = (n: number, currency: string, locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
export interface ShippingMethod { id: string; name: string; /** Delivery window text. */ eta: string; /** Price. 0 shows Free. */ price: number; disabled?: boolean }
export interface ShippingMethodCardProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  methods: ShippingMethod[];
  value: string | null;
  onValueChange: (id: string) => void;
  currency?: string;
  locale?: string;
}

/** Radio cards for shipping methods with ETA and price. */
export const ShippingMethodCard = React.forwardRef<HTMLDivElement, ShippingMethodCardProps>(({ methods, value, onValueChange, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    for (let s = 1; s <= methods.length; s++) { const j = (i + d * s + methods.length * s) % methods.length; if (!methods[j].disabled) { onValueChange(methods[j].id); refs.current[j]?.focus(); return; } }
  };
  const first = methods.findIndex((m) => !m.disabled);
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Shipping method"} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      {methods.map((m, i) => {
        const on = m.id === value;
        return <button key={m.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} disabled={m.disabled} tabIndex={on || (value === null && i === first) ? 0 : -1} onClick={() => onValueChange(m.id)} onKeyDown={(e) => onKey(e, i)} className={cn("box-border flex w-full appearance-none items-center justify-between gap-3 rounded-xl border bg-card p-3 text-left transition-transform active:scale-[0.99] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", on ? "border-primary" : "border-border hover:bg-muted")}><span className="grid"><span className="text-sm font-semibold text-foreground">{m.name}</span><span className="text-xs text-muted-foreground">{m.eta}</span></span><span className={cn("text-sm font-semibold tabular-nums", m.price === 0 ? "text-success" : "text-foreground")}>{m.price === 0 ? "Free" : money(m.price, currency, locale)}</span></button>;
      })}
    </div>
  );
});
ShippingMethodCard.displayName = "ShippingMethodCard";
