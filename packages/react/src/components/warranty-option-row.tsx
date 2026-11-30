"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ShieldIcon } from "../lib/icons";

export interface WarrantyPlan {
  id: string;
  label: string;
  priceLabel: string;
  note: string;
}

/** Extended warranty plans as a radio list. */
export interface WarrantyOptionRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  plans?: WarrantyPlan[];
  defaultSelected?: string;
  onSelect?: (id: string) => void;
}

export const WarrantyOptionRow = React.forwardRef<HTMLDivElement, WarrantyOptionRowProps>(
  function WarrantyOptionRow(
    {
      className,
      plans = [
        { id: "none", label: "No cover", priceLabel: "Rs 0", note: "Standard 7-day return only" },
        { id: "1yr", label: "1 year extra", priceLabel: "Rs 449", note: "Covers defects and wear" },
        { id: "2yr", label: "2 years extra", priceLabel: "Rs 799", note: "Adds accidental damage" },
      ],
      defaultSelected = "1yr",
      onSelect,
      ...props
    },
    ref
  ) {
    const [selected, setSelected] = React.useState(defaultSelected);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <ShieldIcon className="h-4 w-4 text-primary" />
          <p className="font-serif text-lg text-foreground">Protect this purchase</p>
        </div>
        <div role="radiogroup" aria-label="Warranty plan" className="mt-3 grid gap-2 sm:grid-cols-3">
          {plans.map((plan) => {
            const active = selected === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setSelected(plan.id);
                  onSelect?.(plan.id);
                }}
                className={cn(
                  "rounded-md border p-3 text-left transition-colors",
                  active ? "border-primary bg-primary/10" : "border-border bg-transparent hover:border-primary/50"
                )}
              >
                <span className="block text-sm font-medium text-foreground">{plan.label}</span>
                <span className="mt-0.5 block text-sm text-primary tabular-nums">{plan.priceLabel}</span>
                <span className="mt-1 block text-xs text-muted-foreground">{plan.note}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          Cover starts the day the manufacturer warranty ends. Claim online, pickup from home.
        </p>
      </div>
    );
  }
);

export default WarrantyOptionRow;
