"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import type { PricingPlanData } from "../lib/pricing-types";
import { Button } from "./button";
import { CountUp } from "./count-up";

export interface MorphPricingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  plans: PricingPlanData[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  currency?: string;
  onChoose?: (plan: PricingPlanData) => void;
}

/** A radiogroup of plans above one panel. The price counts to the new value and the features swap. */
const MorphPricing = React.forwardRef<HTMLDivElement, MorphPricingProps>(({ plans, value, defaultValue, onValueChange, currency = "$", onChoose, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? plans[0]?.id);
  const active = value ?? inner;
  const ai = Math.max(0, plans.findIndex((p) => p.id === active));
  const plan = plans[ai];
  const n = plans.length;
  const btns = React.useRef<Array<HTMLButtonElement | null>>([]);
  const set = (i: number, focus = false) => {
    const k = (i + n) % n;
    setInner(plans[k].id);
    onValueChange?.(plans[k].id);
    if (focus) btns.current[k]?.focus();
  };
  return (
    <div ref={ref} className={cn("grid gap-4", className)} {...props}>
      <div role="radiogroup" aria-label="Plan" className="inline-flex justify-self-center rounded-full border border-border bg-muted p-1" onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); set(ai + 1, true); }
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); set(ai - 1, true); }
      }}>
        {plans.map((p, i) => (
          <button key={p.id} ref={(el) => { btns.current[i] = el; }} type="button" role="radio" aria-checked={p.id === active} tabIndex={p.id === active ? 0 : -1} onClick={() => set(i)} className={cn("rounded-full px-4 py-1.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", p.id === active ? "bg-background text-foreground shadow-sm" : "text-muted-foreground")}>
            {p.name}
          </button>
        ))}
      </div>
      {plan ? (
        <div className="grid gap-4 rounded-xl border border-primary bg-card p-6 text-card-foreground md:grid-cols-[1fr_1.4fr]">
          <div className="grid content-start gap-2">
            <h3 className="text-xl font-semibold">{plan.name}</h3>
            {plan.description ? <p className="text-sm text-muted-foreground">{plan.description}</p> : null}
            <p className="flex items-baseline gap-1"><CountUp to={plan.monthly} from={plan.monthly} duration={0.6} format={(n) => currency + Math.round(n).toLocaleString("en-US")} className="text-4xl font-extrabold tabular-nums" /><span className="text-sm text-muted-foreground">/mo</span></p>
          </div>
          <ul aria-live="polite" className="grid content-start gap-2 text-sm">
            {plan.features.map((f) => <li key={plan.id + f} className="flex gap-2"><span aria-hidden className="text-primary">✓</span>{f}</li>)}
          </ul>
          <Button className="md:col-span-2" onClick={() => onChoose?.(plan)}>Choose {plan.name}</Button>
        </div>
      ) : null}
    </div>
  );
});
MorphPricing.displayName = "MorphPricing";
export { MorphPricing };
