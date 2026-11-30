"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon } from "../lib/icons";

export interface ExpiringListing {
  id: string;
  name: string;
  daysLeft: number;
}

export interface ListingRenewalCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRenew"> {
  listings?: ExpiringListing[];
  feeEach?: number;
  currency?: string;
  onRenew?: (ids: string[], total: number) => void;
}

const DEFAULT_LISTINGS: ExpiringListing[] = [
  { id: "ex-1", name: "Indigo cushion cover 40cm", daysLeft: 2 },
  { id: "ex-2", name: "Rose cushion cover 45cm", daysLeft: 3 },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const ListingRenewalCard = React.forwardRef<HTMLDivElement, ListingRenewalCardProps>(
  (
    { className, listings = DEFAULT_LISTINGS, feeEach = 20, currency = "Rs ", onRenew, ...props },
    ref
  ) => {
    const [checked, setChecked] = React.useState<string[]>(listings.map((l) => l.id));
    const total = checked.length * feeEach;
    const toggle = (id: string) =>
      setChecked(checked.includes(id) ? checked.filter((c) => c !== id) : [...checked, id]);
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
        <div className="flex items-center gap-1.5">
          <ClockIcon className="h-4 w-4 shrink-0 text-warning" aria-hidden />
          <h3 className="font-serif text-lg text-foreground">Expiring soon</h3>
        </div>
        <ul className="mt-2 space-y-1.5">
          {listings.map((l) => (
            <li key={l.id}>
              <label className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 transition-colors hover:bg-muted">
                <input
                  type="checkbox"
                  checked={checked.includes(l.id)}
                  onChange={() => toggle(l.id)}
                  className="h-3.5 w-3.5 accent-current"
                />
                <span className="min-w-0 flex-1 truncate text-sm text-foreground">{l.name}</span>
                <span
                  className={cn(
                    "shrink-0 text-[11px] tabular-nums",
                    l.daysLeft <= 2 ? "font-medium text-destructive" : "text-warning"
                  )}
                >
                  {l.daysLeft} day{l.daysLeft === 1 ? "" : "s"} left
                </span>
              </label>
            </li>
          ))}
        </ul>
        <button
          type="button"
          disabled={checked.length === 0}
          onClick={() => onRenew?.(checked, total)}
          className="mt-2 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          Renew {checked.length} listing{checked.length === 1 ? "" : "s"} - {format(total, currency)}
        </button>
      </div>
    );
  }
);
ListingRenewalCard.displayName = "ListingRenewalCard";

export { ListingRenewalCard };
