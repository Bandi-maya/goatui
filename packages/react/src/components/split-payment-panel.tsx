"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SplitMethod {
  id: string;
  label: string;
  hint: string;
}

export interface SplitPaymentPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  total?: number;
  currency?: string;
  methods?: SplitMethod[];
  onChange?: (allocation: Record<string, number>) => void;
}

const DEFAULT_METHODS: SplitMethod[] = [
  { id: "sp-1", label: "Visa ····4242", hint: "Card" },
  { id: "sp-2", label: "UPI - bandi@okaxis", hint: "UPI" },
];

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const SplitPaymentPanel = React.forwardRef<HTMLDivElement, SplitPaymentPanelProps>(
  (
    {
      className,
      total = 5499,
      currency = "Rs ",
      methods = DEFAULT_METHODS,
      onChange,
      ...props
    },
    ref
  ) => {
    const [first, setFirst] = React.useState(Math.round(total / 2));
    const firstN = Math.min(Math.max(0, first), total);
    const second = total - firstN;
    const emit = (a: number) =>
      onChange?.({ [methods[0].id]: a, [methods[1].id]: total - a });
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
        <h3 className="font-serif text-lg text-foreground">Split this payment</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Total <span className="font-medium tabular-nums text-foreground">{format(total, currency)}</span> across
          two methods.
        </p>
        <div className="mt-3 space-y-2">
          {methods.map((m, i) => {
            const amount = i === 0 ? firstN : second;
            return (
              <div key={m.id} className="flex items-center gap-3 rounded-md border border-border p-2.5">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-foreground">{m.label}</span>
                  <span className="block text-[11px] text-muted-foreground">{m.hint}</span>
                </span>
                {i === 0 ? (
                  <input
                    inputMode="numeric"
                    aria-label={`Amount on ${m.label}`}
                    value={String(firstN)}
                    onChange={(e) => {
                      const n = Number(e.target.value.replace(/\D/g, ""));
                      setFirst(Number.isFinite(n) ? n : 0);
                      if (Number.isFinite(n)) emit(Math.min(Math.max(0, n), total));
                    }}
                    className="w-20 shrink-0 rounded-md border border-border bg-background px-2 py-1 text-right text-sm tabular-nums text-foreground"
                  />
                ) : (
                  <span className="w-20 shrink-0 text-right text-sm tabular-nums text-muted-foreground">
                    {format(amount, currency)}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          The second method is charged whatever remains.
        </p>
      </div>
    );
  }
);
SplitPaymentPanel.displayName = "SplitPaymentPanel";

export { SplitPaymentPanel };
