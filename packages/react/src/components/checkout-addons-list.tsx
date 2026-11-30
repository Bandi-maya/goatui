"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CheckoutAddon {
  id: string;
  label: string;
  detail: string;
  price: number;
  selected?: boolean;
}

export interface CheckoutAddonsListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  addons?: CheckoutAddon[];
  currency?: string;
  onChange?: (selected: string[], delta: number) => void;
}

const DEFAULT_ADDONS: CheckoutAddon[] = [
  { id: "ad-1", label: "Package protection", detail: "Loss or damage covered in transit", price: 79, selected: true },
  { id: "ad-2", label: "Priority dispatch", detail: "Ships today instead of Thursday", price: 49 },
  { id: "ad-3", label: "Carbon-neutral delivery", detail: "Offsets this delivery", price: 15 },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const CheckoutAddonsList = React.forwardRef<HTMLDivElement, CheckoutAddonsListProps>(
  ({ className, addons = DEFAULT_ADDONS, currency = "Rs ", onChange, ...props }, ref) => {
    const [selected, setSelected] = React.useState<string[]>(
      addons.filter((a) => a.selected).map((a) => a.id)
    );
    const delta = addons.filter((a) => selected.includes(a.id)).reduce((s, a) => s + a.price, 0);
    const toggle = (id: string) => {
      const next = selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id];
      setSelected(next);
      onChange?.(next, addons.filter((a) => next.includes(a.id)).reduce((s, a) => s + a.price, 0));
    };
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">Add to this order</h3>
          <span className="text-[11px] tabular-nums text-muted-foreground">
            {delta > 0 ? `+${format(delta, currency)}` : "No addons"}
          </span>
        </div>
        <ul className="mt-2 space-y-1.5">
          {addons.map((a) => {
            const on = selected.includes(a.id);
            return (
              <li key={a.id}>
                <label
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-md border p-2.5 transition-colors",
                    on ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggle(a.id)}
                    className="h-3.5 w-3.5 accent-current"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-foreground">{a.label}</span>
                    <span className="block text-[11px] text-muted-foreground">{a.detail}</span>
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-foreground">+{format(a.price, currency)}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
CheckoutAddonsList.displayName = "CheckoutAddonsList";

export { CheckoutAddonsList };
