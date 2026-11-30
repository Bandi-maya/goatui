"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface UsageMeter {
  id: string;
  label: string;
  unit: string;
  min?: number;
  max: number;
  step?: number;
  /** Amount included in the base price. */
  included?: number;
  /** Price per unit above the included amount. */
  rate: number;
  defaultValue?: number;
}

export interface UsagePricingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  meters: UsageMeter[];
  /** Flat monthly base price. */
  base?: number;
  currency?: string;
  onChange?: (state: { values: Record<string, number>; total: number }) => void;
}

/** Usage calculator: one slider per meter, a base price and a live total with a cost breakdown. */
const UsagePricing = React.forwardRef<HTMLDivElement, UsagePricingProps>(
  ({ meters, base = 0, currency = "$", onChange, className, ...props }, ref) => {
    const [values, setValues] = React.useState<Record<string, number>>(() => Object.fromEntries(meters.map((m) => [m.id, m.defaultValue ?? m.min ?? 0])));
    const uid = React.useId();
    const costs = meters.map((m) => ({ id: m.id, label: m.label, cost: Math.max(0, (values[m.id] ?? 0) - (m.included ?? 0)) * m.rate }));
    const total = base + costs.reduce((s, c) => s + c.cost, 0);
    const money = (n: number) => `${currency}${n.toFixed(2)}`;
    return (
      <div ref={ref} className={cn("grid gap-6 rounded-xl border border-border bg-card p-6 text-card-foreground md:grid-cols-2", className)} {...props}>
        <div className="grid content-start gap-4">
          {meters.map((m) => (
            <div key={m.id} className="grid gap-1.5">
              <label htmlFor={`${uid}-${m.id}`} className="flex justify-between text-sm font-medium">
                {m.label}
                <b className="tabular-nums">{values[m.id]} {m.unit}</b>
              </label>
              <input
                id={`${uid}-${m.id}`}
                type="range"
                min={m.min ?? 0}
                max={m.max}
                step={m.step ?? 1}
                value={values[m.id]}
                className="w-full accent-[hsl(var(--goat-primary))]"
                onChange={(e) => {
                  const next = { ...values, [m.id]: Number(e.target.value) };
                  setValues(next);
                  const t = base + meters.reduce((s, x) => s + Math.max(0, (next[x.id] ?? 0) - (x.included ?? 0)) * x.rate, 0);
                  onChange?.({ values: next, total: t });
                }}
              />
            </div>
          ))}
        </div>
        <div className="grid content-start gap-3">
          <p className="flex items-baseline gap-1" data-total><span className="text-4xl font-extrabold tabular-nums">{money(total)}</span><span className="text-sm text-muted-foreground">/ month</span></p>
          <dl className="grid gap-1 text-sm tabular-nums">
            <div className="flex justify-between"><dt className="text-muted-foreground">Base</dt><dd>{money(base)}</dd></div>
            {costs.map((c) => (
              <div key={c.id} className="flex justify-between"><dt className="text-muted-foreground">{c.label}</dt><dd>{money(c.cost)}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    );
  }
);
UsagePricing.displayName = "UsagePricing";
export { UsagePricing };
