"use client";

import * as React from "react";
import { IconCheck, IconCross } from "../lib/sections";
import { cn } from "../lib/utils";

export interface PricingComparePlan {
  name: string;
  price: string;
  period?: string;
}

export interface PricingCompareRow {
  label: string;
  values: (boolean | string)[];
}

export interface PricingCompareProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  sub?: string;
  plans?: PricingComparePlan[];
  rows?: PricingCompareRow[];
  selectedPlan?: number;
  defaultSelectedPlan?: number;
  onSelectedPlanChange?: (index: number) => void;
}

function Cell({ v }: { v: boolean | string }) {
  if (typeof v === "string") return <span className="text-sm tabular-nums text-foreground">{v}</span>;
  return v ? <IconCheck size={18} className="text-primary" aria-label="Included" /> : <IconCross size={18} className="text-muted-foreground/60" aria-label="Not included" />;
}

/** Plan comparison: a tab-switched spec list on phones, the full matrix on larger screens. */
const PricingCompare = React.forwardRef<HTMLElement, PricingCompareProps>(
  ({ className, "aria-label": ariaLabel, title, sub, plans = [], rows = [], selectedPlan, defaultSelectedPlan = 0, onSelectedPlanChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSelectedPlan);
    const sel = Math.min(selectedPlan ?? inner, Math.max(plans.length - 1, 0));
    const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const select = (i: number) => {
      if (selectedPlan === undefined) setInner(i);
      onSelectedPlanChange?.(i);
    };
    const onTabKeys = (e: React.KeyboardEvent) => {
      const n = plans.length;
      if (n === 0) return;
      let next: number | null = null;
      if (e.key === "ArrowRight") next = (sel + 1) % n;
      if (e.key === "ArrowLeft") next = (sel + n - 1) % n;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = n - 1;
      if (next !== null) {
        e.preventDefault();
        select(next);
        tabRefs.current[next]?.focus();
      }
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          {title && <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-3xl">{title}</h2>}
          {sub && <p className="mt-1.5 text-sm text-muted-foreground">{sub}</p>}
          <div className="mt-6 lg:hidden">
            <div role="tablist" aria-label="Plan" className="flex flex-wrap gap-1 rounded-xl bg-secondary p-1" onKeyDown={onTabKeys}>
              {plans.map((p, i) => (
                <button
                  key={p.name}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  aria-selected={sel === i}
                  tabIndex={sel === i ? 0 : -1}
                  onClick={() => select(i)}
                  className={cn(
                    "min-h-11 flex-1 rounded-lg px-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    sel === i ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                  )}
                >
                  {p.name}
                </button>
              ))}
            </div>
            {plans[sel] && (
              <p className="mt-4 text-3xl font-semibold tabular-nums text-foreground">
                {plans[sel].price}
                <span className="ml-1 text-sm font-normal text-muted-foreground">{plans[sel].period ?? "/ month"}</span>
              </p>
            )}
            <dl className="mt-3 divide-y divide-border rounded-xl border border-border bg-card" aria-live="polite">
              {rows.map((r) => (
                <div key={r.label} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 px-4 py-3">
                  <dt className="text-sm text-muted-foreground">{r.label}</dt>
                  <dd className="ml-auto text-right">
                    <Cell v={r.values[sel]} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-6 hidden overflow-hidden rounded-xl border border-border bg-card lg:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-4 text-sm font-medium text-muted-foreground">
                    <span className="sr-only">Feature</span>
                  </th>
                  {plans.map((p, i) => (
                    <th key={p.name} className={cn("p-4 align-bottom", i === 1 && "bg-secondary")}>
                      <div className="text-sm font-semibold text-foreground">{p.name}</div>
                      <div className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
                        {p.price}
                        <span className="ml-1 text-xs font-normal text-muted-foreground">{p.period ?? "/ mo"}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-b border-border last:border-0">
                    <th scope="row" className="p-4 text-sm font-normal text-muted-foreground">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className={cn("p-4", i === 1 && "bg-secondary")}>
                        <Cell v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    );
  }
);
PricingCompare.displayName = "PricingCompare";

export { PricingCompare };
