"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface AddonItem {
  id: string;
  name: string;
  description?: string;
  price: number;
}

export interface AddonPickerProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  items: AddonItem[];
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  currency?: string;
  periodLabel?: string;
  totalLabel?: string;
}

/** Add-on picker: checkbox rows that roll up into a running monthly total. */
const AddonPicker = React.forwardRef<HTMLElement, AddonPickerProps>(
  ({ className, "aria-label": ariaLabel, title = "Add-ons", items, selectedIds, defaultSelectedIds = [], onSelectionChange, currency = "$", periodLabel = "/ mo", totalLabel = "Add-ons total", ...props }, ref) => {
    const [inner, setInner] = React.useState<string[]>(defaultSelectedIds);
    const sel = selectedIds ?? inner;
    const toggle = (id: string) => {
      const next = sel.includes(id) ? sel.filter((s) => s !== id) : [...sel, id];
      if (selectedIds === undefined) setInner(next);
      onSelectionChange?.(next);
    };
    const total = items.filter((i) => sel.includes(i.id)).reduce((s, i) => s + i.price, 0);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
          <div className="rounded-xl border border-border bg-card">
            <p className="border-b border-border px-4 py-3 text-sm font-semibold text-foreground sm:px-5">{title}</p>
            <ul className="divide-y divide-border">
              {items.map((item) => {
                const on = sel.includes(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => toggle(item.id)}
                      className="flex min-h-11 w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "inline-flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors motion-reduce:transition-none",
                          on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"
                        )}
                      >
                        {on && <IconCheck size={12} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-foreground">{item.name}</span>
                        {item.description && <span className="block text-xs text-muted-foreground">{item.description}</span>}
                      </span>
                      <span className="shrink-0 text-sm tabular-nums text-muted-foreground">+{currency}{item.price}{periodLabel}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div aria-live="polite" className="flex items-center justify-between border-t border-border px-4 py-3 sm:px-5">
              <span className="text-sm text-muted-foreground">{totalLabel}</span>
              <span className="text-base font-semibold tabular-nums text-foreground">+{currency}{total.toLocaleString()}{periodLabel}</span>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
AddonPicker.displayName = "AddonPicker";

export { AddonPicker };
