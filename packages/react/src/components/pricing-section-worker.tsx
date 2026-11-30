"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { PricingCardWorker } from "./pricing-card-worker";

export interface PricingPlanWorker {
  id: string;
  name: string;
  /** Price per billing interval. Strings such as "Free" are shown as is. */
  price: { monthly: number | string; yearly: number | string };
  description?: string;
  features: string[];
  featured?: boolean;
  ctaLabel?: string;
}

export type BillingIntervalWorker = "monthly" | "yearly";

export interface PricingSectionPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  plans: PricingPlanWorker[];
  /** Controlled interval. */
  interval?: BillingIntervalWorker;
  defaultInterval?: BillingIntervalWorker;
  onIntervalChange?: (interval: BillingIntervalWorker) => void;
  /** Currency symbol put before numeric prices. */
  currency?: string;
  /** Text shown beside the yearly option, e.g. "Save 20%". */
  yearlyNote?: string;
  onSelectPlan?: (plan: PricingPlanWorker, interval: BillingIntervalWorker) => void;
}

/** Plan grid with a monthly/yearly switch. */
const PricingSectionWorker = React.forwardRef<HTMLDivElement, PricingSectionPropsWorker>(
  ({ plans, interval, defaultInterval = "monthly", onIntervalChange, currency = "$", yearlyNote, onSelectPlan, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<BillingIntervalWorker>(defaultInterval);
    const cur = interval ?? inner;
    const set = (v: BillingIntervalWorker) => {
      if (interval === undefined) setInner(v);
      onIntervalChange?.(v);
    };
    return (
      <div ref={ref} className={cn("space-y-8", className)} {...props}>
        <div role="radiogroup" aria-label="Billing interval" className="mx-auto flex w-fit gap-1 rounded-full border border-border bg-secondary p-1 text-sm">
          {(["monthly", "yearly"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={cur === v}
              onClick={() => set(v)}
              className={cn(
                "rounded-full px-4 py-1.5 capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                cur === v ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              {v}
              {v === "yearly" && yearlyNote ? <span className="ml-1.5 text-xs text-primary">{yearlyNote}</span> : null}
            </button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
          {plans.map((p) => {
            const raw = p.price[cur];
            return (
              <PricingCardWorker
                key={p.id}
                name={p.name}
                description={p.description}
                features={p.features}
                featured={p.featured}
                ctaLabel={p.ctaLabel}
                price={typeof raw === "number" ? `${currency}${raw}` : raw}
                period={typeof raw === "number" ? (cur === "monthly" ? "/ month" : "/ year") : undefined}
                onCtaClick={() => onSelectPlan?.(p, cur)}
              />
            );
          })}
        </div>
      </div>
    );
  }
);
PricingSectionWorker.displayName = "PricingSectionWorker";
export { PricingSectionWorker };
