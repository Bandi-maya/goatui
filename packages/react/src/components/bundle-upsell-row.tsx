"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BundleItem { id: string; name: string; /** Price in whole currency units. */ price: number; /** Main item that cannot be unticked. */ locked?: boolean; image?: string }
export interface BundleUpsellRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly BundleItem[];
  /** Percent off when every item is chosen. */
  discountPercent?: number;
  currency?: string;
  selectedIds?: readonly string[];
  defaultSelectedIds?: readonly string[];
  onSelectionChange?: (ids: readonly string[]) => void;
  onAddBundle?: (ids: readonly string[]) => void;
}

/** Items bought together with plus signs between them and a tick on each. The discount only applies when all are chosen, and the total says so in words. */
const BundleUpsellRow = React.forwardRef<HTMLDivElement, BundleUpsellRowProps>(({ items, discountPercent = 10, currency = "$", selectedIds, defaultSelectedIds, onSelectionChange, onAddBundle, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<readonly string[]>(defaultSelectedIds ?? items.map((i) => i.id)), sel = selectedIds ?? inner;
  const toggle = (it: BundleItem) => { if (it.locked) return; const n = sel.includes(it.id) ? sel.filter((x) => x !== it.id) : [...sel, it.id]; setInner(n); onSelectionChange?.(n); };
  const chosen = items.filter((i) => it_in(sel, i)), all = chosen.length === items.length;
  const sum = chosen.reduce((a, b) => a + b.price, 0), total = all ? sum * (1 - discountPercent / 100) : sum, money = (v: number) => `${currency}${v.toFixed(2)}`;
  return (
    <div ref={ref} className={cn("w-full max-w-xl rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="mb-3 text-sm font-semibold text-foreground">Frequently bought together</p>
      <ul className="flex flex-wrap items-stretch gap-2">
        {items.map((it, k) => {
          const on = it_in(sel, it);
          return (
            <React.Fragment key={it.id}>
              {k > 0 && <li aria-hidden className="flex items-center text-lg text-muted-foreground">+</li>}
              <li>
                <button type="button" role="checkbox" aria-checked={on} aria-disabled={it.locked || undefined} onClick={() => toggle(it)} className={cn("flex h-full w-32 flex-col gap-1 rounded-md border-2 p-2 text-left active:scale-[0.97]", on ? "border-foreground" : "border-border", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
                  <span className="relative block aspect-square w-full overflow-hidden rounded-[4px] bg-muted">
                    {it.image && <img src={it.image} alt="" className="h-full w-full object-cover" />}
                    <span aria-hidden className={cn("absolute left-1 top-1 flex h-5 w-5 items-center justify-center rounded-[4px] border-2 border-foreground", on ? "bg-foreground text-background" : "bg-card")}>{on && <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
                  </span>
                  <span className="text-xs font-medium leading-tight text-foreground">{it.name}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">{it.locked ? "This item " : ""}{money(it.price)}</span>
                </button>
              </li>
            </React.Fragment>
          );
        })}
      </ul>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm text-foreground"><span className="font-semibold tabular-nums">{money(total)}</span> <span className="text-muted-foreground">{all ? `for all ${items.length}, ${discountPercent}% off` : `for ${chosen.length} of ${items.length}, no bundle discount`}</span></p>
        <button type="button" onClick={() => onAddBundle?.(chosen.map((c) => c.id))} className={cn("min-h-11 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground active:scale-[0.96]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Add {chosen.length} to cart</button>
      </div>
    </div>
  );
});
function it_in(sel: readonly string[], i: BundleItem) { return i.locked || sel.includes(i.id); }
BundleUpsellRow.displayName = "BundleUpsellRow";

export { BundleUpsellRow };
