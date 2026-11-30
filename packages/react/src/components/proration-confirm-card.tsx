"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProrationLine {
  id: string;
  label: string;
  amount: number;
  credit?: boolean;
}

export interface ProrationConfirmCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onConfirm"> {
  fromPlan?: string;
  toPlan?: string;
  lines?: ProrationLine[];
  nextBillLabel?: string;
  currency?: string;
  confirming?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

const DEFAULT_LINES: ProrationLine[] = [
  { id: "pl-1", label: "Unused time on Starter (21 days)", amount: 690, credit: true },
  { id: "pl-2", label: "Pro for the rest of the cycle", amount: 1450 },
  { id: "pl-3", label: "GST (18%)", amount: 137 },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const ProrationConfirmCard = React.forwardRef<HTMLDivElement, ProrationConfirmCardProps>(
  (
    {
      className,
      fromPlan = "Starter",
      toPlan = "Pro",
      lines = DEFAULT_LINES,
      nextBillLabel = "Next full bill on 1 Jan 2027",
      currency = "Rs ",
      confirming = false,
      onConfirm,
      onCancel,
      ...props
    },
    ref
  ) => {
    const dueToday = lines.reduce((s, l) => s + (l.credit ? -l.amount : l.amount), 0);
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
        <h3 className="font-serif text-lg text-foreground">
          Switch to {toPlan}
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          From {fromPlan}. {nextBillLabel}.
        </p>
        <dl className="mt-3 space-y-1.5">
          {lines.map((l) => (
            <div key={l.id} className="flex items-baseline justify-between gap-3 text-sm">
              <dt className="min-w-0 text-muted-foreground">{l.label}</dt>
              <dd
                className={cn(
                  "shrink-0 tabular-nums",
                  l.credit ? "text-success" : "text-foreground"
                )}
              >
                {l.credit ? `-${format(l.amount, currency)}` : format(l.amount, currency)}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-2 flex items-baseline justify-between gap-3 border-t border-dashed border-border pt-2.5">
          <span className="text-sm font-medium text-foreground">Due today</span>
          <span className="font-serif text-lg tabular-nums text-foreground">{format(dueToday, currency)}</span>
        </div>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            Keep {fromPlan}
          </button>
          <button
            type="button"
            disabled={confirming}
            onClick={onConfirm}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {confirming ? "Switching..." : `Confirm switch - pay ${format(dueToday, currency)}`}
          </button>
        </div>
      </div>
    );
  }
);
ProrationConfirmCard.displayName = "ProrationConfirmCard";

export { ProrationConfirmCard };
