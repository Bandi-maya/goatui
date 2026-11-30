"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NetWorthSlice {
  label: string;
  value: number;
}

export interface NetWorthCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  total: string;
  /** e.g. "+$2,140 this month". */
  change?: string;
  changePositive?: boolean;
  slices: NetWorthSlice[];
  currency?: string;
}

const SHADES = [100, 65, 40, 20, 10];

/** Net worth card: total, a stacked token-shaded asset bar and its legend. */
const NetWorthCard = React.forwardRef<HTMLElement, NetWorthCardProps>(
  ({ className, "aria-label": ariaLabel, title = "Net worth", total, change, changePositive = true, slices, currency = "$", ...props }, ref) => {
    const sum = slices.reduce((s, x) => s + x.value, 0) || 1;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</p>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <p className="text-3xl font-semibold tabular-nums tracking-tight text-foreground">{total}</p>
              {change && (
                <p className={cn("text-sm font-medium tabular-nums", changePositive ? "text-success" : "text-destructive")}>{change}</p>
              )}
            </div>
            <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-muted" aria-hidden>
              {slices.map((s, i) => (
                <div
                  key={s.label}
                  style={{
                    width: `${(s.value / sum) * 100}%`,
                    backgroundColor: `color-mix(in srgb, var(--color-primary) ${SHADES[Math.min(i, SHADES.length - 1)]}%, transparent)`,
                  }}
                />
              ))}
            </div>
            <ul className="mt-4 space-y-1.5">
              {slices.map((s, i) => (
                <li key={s.label} className="flex items-center gap-2 text-sm">
                  <span
                    aria-hidden
                    className="size-3 shrink-0 rounded-sm"
                    style={{ backgroundColor: `color-mix(in srgb, var(--color-primary) ${SHADES[Math.min(i, SHADES.length - 1)]}%, transparent)` }}
                  />
                  <span className="min-w-0 flex-1 truncate text-muted-foreground">{s.label}</span>
                  <span className="shrink-0 tabular-nums text-foreground">{currency}{s.value.toLocaleString()}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }
);
NetWorthCard.displayName = "NetWorthCard";

export { NetWorthCard };
