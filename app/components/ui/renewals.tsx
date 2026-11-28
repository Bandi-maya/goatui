"use client";

import * as React from "react";
import { clsx } from "clsx";

export interface RenewalItem {
  id: string | number;
  name: string;
  /** monthly price */
  monthly: number;
  next: string;
}

export interface RenewalsProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: RenewalItem[];
  title?: string;
  currency?: string;
}

const DEFAULT_ITEMS: RenewalItem[] = [
  { id: 1, name: "Music", monthly: 11, next: "2 Dec" },
  { id: 2, name: "Cloud", monthly: 3, next: "9 Dec" },
  { id: 3, name: "Gym", monthly: 38, next: "15 Dec" },
  { id: 4, name: "News", monthly: 8, next: "21 Dec" },
];

const Renewals = React.forwardRef<HTMLDivElement, RenewalsProps>(
  ({ className, items = DEFAULT_ITEMS, title = "Renewals", currency = "$", ...props }, ref) => {
    const [yearly, setYearly] = React.useState(false);
    const k = yearly ? 12 : 1;
    const total = items.reduce((a, i) => a + i.monthly * k, 0);
    const fmt = (n: number) => `${currency}${n.toLocaleString("en-US")}`;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <div role="group" aria-label="Billing period" className="mt-1.5 -ml-1.5 flex gap-1">
              {[
                { y: false, label: "Month" },
                { y: true, label: "Year" },
              ].map((o) => (
                <button
                  key={o.label}
                  type="button"
                  aria-pressed={yearly === o.y}
                  onClick={() => setYearly(o.y)}
                  className={clsx(
                    "rounded-md px-1.5 py-0.5 text-[10px] uppercase tracking-[0.14em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                    yearly === o.y ? "bg-foreground text-background" : "text-muted-foreground"
                  )}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <span className="font-serif text-lg sm:text-xl leading-none tabular-nums text-foreground">{fmt(total)}</span>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {items.map((i) => (
            <li key={i.id} className="flex items-baseline gap-2 py-2.5">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-foreground">{i.name}</span>
                <span className="block text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{i.next}</span>
              </span>
              <span className="shrink-0 font-serif text-base tabular-nums text-foreground">{fmt(i.monthly * k)}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
Renewals.displayName = "Renewals";

export { Renewals };
export default Renewals;
