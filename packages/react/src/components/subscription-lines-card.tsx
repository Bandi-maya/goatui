"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SubscriptionLine {
  id: string;
  label: string;
  detail: string;
  amount: number;
}

export interface SubscriptionLinesCardProps extends React.HTMLAttributes<HTMLDivElement> {
  planLabel?: string;
  lines?: SubscriptionLine[];
  cycleLabel?: string;
  currency?: string;
}

const DEFAULT_LINES: SubscriptionLine[] = [
  { id: "sl-1", label: "Pro plan", detail: "Base subscription", amount: 999 },
  { id: "sl-2", label: "3 seats", detail: "Rs 150 per seat", amount: 450 },
  { id: "sl-3", label: "Extra storage", detail: "100 GB add-on", amount: 199 },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const SubscriptionLinesCard = React.forwardRef<HTMLDivElement, SubscriptionLinesCardProps>(
  (
    {
      className,
      planLabel = "Pro, billed monthly",
      lines = DEFAULT_LINES,
      cycleLabel = "/mo",
      currency = "Rs ",
      ...props
    },
    ref
  ) => {
    const total = lines.reduce((s, l) => s + l.amount, 0);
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
        <h3 className="font-serif text-lg text-foreground">Your subscription</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{planLabel}</p>
        <dl className="mt-3 space-y-2">
          {lines.map((l) => (
            <div key={l.id} className="flex items-baseline justify-between gap-3">
              <dt className="min-w-0">
                <span className="block text-sm text-foreground">{l.label}</span>
                <span className="block text-[11px] text-muted-foreground">{l.detail}</span>
              </dt>
              <dd className="shrink-0 text-sm tabular-nums text-foreground">{format(l.amount, currency)}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-2 flex items-baseline justify-between gap-3 border-t border-dashed border-border pt-2.5">
          <span className="text-sm font-medium text-foreground">Total{ cycleLabel }</span>
          <span className="font-serif text-lg tabular-nums text-foreground">
            {format(total, currency)}{cycleLabel}
          </span>
        </div>
      </div>
    );
  }
);
SubscriptionLinesCard.displayName = "SubscriptionLinesCard";

export { SubscriptionLinesCard };
