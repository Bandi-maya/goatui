"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PlusIcon } from "../lib/nav-icons";

export interface QuantityNavItem {
  id: string;
  label: string;
  /** Unit label, such as "bars" or "boxes". */
  unit: string;
  /** Price per unit. */
  price: number;
  /** Units added per press. */
  step?: number;
}

export interface QuantityNavProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: readonly QuantityNavItem[];
  /** Controlled quantities by item id. */
  quantities?: Record<string, number>;
  defaultQuantities?: Record<string, number>;
  onQuantitiesChange?: (quantities: Record<string, number>) => void;
  currency?: string;
}

/** Tab-style nav where each tab carries its own running quantity and the active tab shows an add and remove row with an order total. */
const QuantityNav = React.forwardRef<HTMLDivElement, QuantityNavProps>(
  ({ items, quantities, defaultQuantities = {}, onQuantitiesChange, currency = "$", className, ...props }, ref) => {
    const [inner, setInner] = React.useState<Record<string, number>>(defaultQuantities);
    const [activeId, setActiveId] = React.useState(items[0]?.id);
    const q = quantities ?? inner;
    const item = items.find((i) => i.id === activeId) ?? items[0];
    const step = item?.step ?? 1;
    const total = items.reduce((n, i) => n + (q[i.id] ?? 0) * i.price, 0);

    const change = (id: string, delta: number) => {
      const next = { ...q, [id]: Math.max(0, (q[id] ?? 0) + delta) };
      if (quantities === undefined) setInner(next);
      onQuantitiesChange?.(next);
    };
    if (!item) return null;

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card", className)} {...props}>
        <div role="tablist" aria-label="Products" className="flex overflow-x-auto border-b border-border">
          {items.map((i) => {
            const on = i.id === item.id;
            const n = q[i.id] ?? 0;
            return (
              <button key={i.id} role="tab" type="button" aria-selected={on} onClick={() => setActiveId(i.id)} className={cn("relative flex h-11 shrink-0 items-center gap-1.5 px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                {i.label}
                {n > 0 && <span className="rounded-full bg-primary px-1.5 text-[11px] tabular-nums text-primary-foreground">{n}</span>}
                {on && <span aria-hidden className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />}
              </button>
            );
          })}
        </div>
        <div role="tabpanel" className="flex items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{item.label}</p>
            <p className="text-xs tabular-nums text-muted-foreground">
              {currency}
              {item.price} per {item.unit}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" aria-label={`Remove ${step} ${item.unit}`} disabled={(q[item.id] ?? 0) === 0} onClick={() => change(item.id, -step)} className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-lg leading-none text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">
              −
            </button>
            <span aria-live="polite" className="w-10 text-center text-sm tabular-nums text-foreground">
              {q[item.id] ?? 0}
            </span>
            <button type="button" aria-label={`Add ${step} ${item.unit}`} onClick={() => change(item.id, step)} className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <PlusIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm">
          <span className="text-muted-foreground">Order total</span>
          <span className="font-semibold tabular-nums text-foreground">
            {currency}
            {total}
          </span>
        </div>
      </div>
    );
  }
);
QuantityNav.displayName = "QuantityNav";

export { QuantityNav };
