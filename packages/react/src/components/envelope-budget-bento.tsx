"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoWalletIcon } from "./bento-shared";

export interface Envelope {
  name: string;
  spent: number;
  total: number;
}

export interface EnvelopeBudgetBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  periodLabel?: string;
  envelopes?: Envelope[];
  listTitle?: string;
  leftTitle?: string;
  /** Text after the computed left amount, e.g. per-day hint. Overrides default. */
  leftHint?: string;
  daysLeft?: number;
  headsUpTitle?: string;
  headsUpText?: string;
  /** Currency formatter. Default INR, en-IN. */
  format?: (n: number) => string;
}

const inr = (n: number) => "\u20B9" + n.toLocaleString("en-IN");

/** Envelope budget bento: monthly envelopes with spent bars and totals. */
const EnvelopeBudgetBento = React.forwardRef<HTMLElement, EnvelopeBudgetBentoProps>(
  (
    {
      headerIcon = <BentoWalletIcon size={18} />,
      periodLabel = "November envelopes · 3 days left",
      envelopes = [
        { name: "Groceries", spent: 6200, total: 8000 },
        { name: "Eating out", spent: 3100, total: 4000 },
        { name: "Fuel", spent: 2400, total: 3500 },
        { name: "Fun money", spent: 1950, total: 2000 },
      ],
      listTitle = "Envelopes",
      leftTitle = "Left to spend",
      leftHint,
      daysLeft = 3,
      headsUpTitle = "Heads up",
      headsUpText = "Fun money is nearly full. Eating out has ₹900 left if you move some over.",
      format = inr,
      className,
      ...props
    },
    ref
  ) => {
    const spent = envelopes.reduce((n, e) => n + e.spent, 0);
    const total = envelopes.reduce((n, e) => n + e.total, 0);
    const left = total - spent;
    return (
      <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Envelope budget" {...props}>
        <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
          <div className="flex min-w-0 items-center gap-3">
            {headerIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{headerIcon}</span>}
            <span className="min-w-0">
              <span className="block text-sm font-bold text-foreground">{format(spent)} of {format(total)}</span>
              <span className="block truncate text-[11px] text-muted-foreground">{periodLabel}</span>
            </span>
          </div>
          <span className="shrink-0 text-lg font-bold tabular-nums text-primary">{total > 0 ? Math.round((spent / total) * 100) : 0}%</span>
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4 sm:col-span-2")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{listTitle}</span>
          <ul className="mt-2.5 flex flex-col gap-3">
            {envelopes.map((e) => {
              const pct = e.total > 0 ? Math.round((e.spent / e.total) * 100) : 0;
              const over = e.spent >= e.total;
              return (
                <li key={e.name}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-foreground">{e.name}</span>
                    <span className={cn("text-[10px] tabular-nums", over ? "font-bold text-destructive" : "text-muted-foreground")}>
                      {format(e.spent)} / {format(e.total)}
                      {over ? " · full" : ""}
                    </span>
                  </div>
                  <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-muted">
                    <span className={cn("block h-full rounded-full", over ? "bg-destructive" : "bg-primary")} style={{ width: `${Math.min(pct, 100)}%` }} />
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{leftTitle}</span>
          <p className="mt-1.5 text-lg font-bold tabular-nums text-foreground">{format(left)}</p>
          <p className="text-[11px] text-muted-foreground">{leftHint ?? `About ${format(Math.round(left / Math.max(1, daysLeft)))} per day`}</p>
        </div>
        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{headsUpTitle}</span>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">{headsUpText}</p>
        </div>
      </section>
    );
  }
);
EnvelopeBudgetBento.displayName = "EnvelopeBudgetBento";

export { EnvelopeBudgetBento };
