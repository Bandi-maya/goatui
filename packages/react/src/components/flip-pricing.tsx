"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import type { PricingPlanData } from "../lib/pricing-types";
import { Button } from "./button";

export interface FlipPricingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  plans: PricingPlanData[];
  /** Controlled: true shows the yearly face. */
  yearly?: boolean;
  defaultYearly?: boolean;
  onYearlyChange?: (yearly: boolean) => void;
  currency?: string;
  onChoose?: (plan: PricingPlanData, yearly: boolean) => void;
}

/** Plan cards that flip from monthly to yearly pricing. The hidden face is aria-hidden and not focusable. */
const FlipPricing = React.forwardRef<HTMLDivElement, FlipPricingProps>(({ plans, yearly, defaultYearly = false, onYearlyChange, currency = "$", onChoose, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultYearly);
  const y = yearly ?? inner;
  return (
    <div ref={ref} className={cn("grid gap-6", className)} {...props}>
      <Button variant="outline" aria-pressed={y} className="justify-self-center" onClick={() => { setInner(!y); onYearlyChange?.(!y); }}>
        {y ? "Show monthly" : "Show yearly"}
      </Button>
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((p, i) => {
          const yr = p.yearly ?? p.monthly;
          const face = "col-start-1 row-start-1 grid content-start gap-3 rounded-xl border border-border bg-card p-5 text-card-foreground [backface-visibility:hidden]";
          return (
            <div key={p.id} data-flipped={y} className="grid [perspective:1000px]">
              <div className="grid transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none" style={{ transform: y ? "rotateY(180deg)" : "none", transitionDelay: `${i * 60}ms` }}>
                <div className={face} aria-hidden={y} data-face="front">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  {p.description ? <p className="text-sm text-muted-foreground">{p.description}</p> : null}
                  <p className="flex items-baseline gap-1"><span className="text-4xl font-extrabold tabular-nums">{currency}{p.monthly}</span><span className="text-sm text-muted-foreground">/month</span></p>
                  <Button variant="outline" tabIndex={y ? -1 : 0} onClick={() => onChoose?.(p, false)}>Choose {p.name}</Button>
                </div>
                <div className={face} style={{ transform: "rotateY(180deg)" }} aria-hidden={!y} data-face="back">
                  <h3 className="text-lg font-semibold">{p.name}, yearly</h3>
                  <p className="text-sm text-muted-foreground tabular-nums">Billed {currency}{yr * 12} once a year</p>
                  <p className="flex items-baseline gap-1"><span className="text-4xl font-extrabold tabular-nums">{currency}{yr}</span><span className="text-sm text-muted-foreground">/month</span></p>
                  <p className="text-sm font-medium text-primary tabular-nums">{p.monthly > yr ? `Save ${currency}${(p.monthly - yr) * 12}` : "Same price"}</p>
                  <Button tabIndex={y ? 0 : -1} onClick={() => onChoose?.(p, true)}>Choose {p.name}</Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});
FlipPricing.displayName = "FlipPricing";
export { FlipPricing };
