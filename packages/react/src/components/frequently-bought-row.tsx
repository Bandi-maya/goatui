"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface BoughtItem { id: string; name: string; src: string; price: number }
export interface FrequentlyBoughtRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  items: BoughtItem[];
  /** Ids currently checked. Controlled. */
  selected: string[];
  onSelectedChange: (ids: string[]) => void;
  currency?: string;
  locale?: string;
  onAddSelected?: (ids: string[]) => void;
  heading?: string;
}

/** Row of items with checkboxes and a running total of the checked ones. */
export const FrequentlyBoughtRow = React.forwardRef<HTMLDivElement, FrequentlyBoughtRowProps>(({ items, selected, onSelectedChange, currency = "USD", locale = "en-US", onAddSelected, heading = "Frequently bought together", className, label, ...props }, ref) => {
  const fmt = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const total = items.filter((i) => selected.includes(i.id)).reduce((s, i) => s + i.price, 0);
  const toggle = (id: string) => onSelectedChange(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);
  return (
    <section ref={ref} aria-label={label ?? heading} className={cn("box-border grid w-full max-w-xl gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <h3 className="m-0 text-sm font-semibold text-foreground">{heading}</h3>
      <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
        {items.map((it) => {
          const on = selected.includes(it.id);
          return (
            <li key={it.id} className="w-24">
              <label className="grid cursor-pointer gap-1">
                <span className={cn("relative block aspect-square overflow-hidden rounded-lg border bg-muted", on ? "border-primary" : "border-border opacity-70")}><img src={it.src} alt="" className="block h-full w-full object-cover" /></span>
                <span className="flex items-start gap-1.5"><input type="checkbox" checked={on} onChange={() => toggle(it.id)} className="mt-0.5 h-3.5 w-3.5 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><span className="grid text-xs leading-tight"><span className="text-foreground">{it.name}</span><span className="tabular-nums text-muted-foreground">{fmt(it.price)}</span></span></span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between gap-2 border-t border-border pt-2">
        <span className="text-xs text-muted-foreground">Total for {selected.length} {selected.length === 1 ? "item" : "items"}: <strong aria-live="polite" className="text-sm tabular-nums text-foreground">{fmt(total)}</strong></span>
        {onAddSelected && <button type="button" disabled={selected.length === 0} onClick={() => onAddSelected(selected)} className="h-8 appearance-none rounded-md border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 motion-reduce:active:scale-100">Add selected</button>}
      </div>
    </section>
  );
});
FrequentlyBoughtRow.displayName = "FrequentlyBoughtRow";
