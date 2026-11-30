"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import type { PricingPlanData } from "../lib/pricing-types";
import { Button } from "./button";

export type { PricingPlanData };

export interface ExpandPricingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  plans: PricingPlanData[];
  /** Controlled open plan id. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  currency?: string;
  /** Also open a plan when the pointer enters it. */
  openOnHover?: boolean;
  ctaLabel?: (plan: PricingPlanData) => string;
  onChoose?: (plan: PricingPlanData) => void;
}

/** Plan cards in a row. The open one grows and shows its features. Header buttons carry aria-expanded. */
const ExpandPricing = React.forwardRef<HTMLDivElement, ExpandPricingProps>(
  ({ plans, value, defaultValue, onValueChange, currency = "$", openOnHover = true, ctaLabel = (p) => `Choose ${p.name}`, onChoose, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? plans[0]?.id);
    const open = value ?? inner;
    const set = (id: string) => {
      setInner(id);
      onValueChange?.(id);
    };
    const uid = React.useId();
    return (
      <div ref={ref} className={cn("flex flex-col gap-3 md:flex-row", className)} {...props}>
        {plans.map((p) => {
          const isOpen = p.id === open;
          return (
            <article
              key={p.id}
              data-open={isOpen}
              onMouseEnter={openOnHover ? () => set(p.id) : undefined}
              className={cn("flex flex-col gap-3 rounded-xl border bg-card p-5 text-card-foreground transition-[flex-grow] duration-300 motion-reduce:transition-none md:basis-0", isOpen ? "border-primary md:grow-[2.6]" : "border-border md:grow")}
            >
              <button type="button" aria-expanded={isOpen} aria-controls={`${uid}-${p.id}`} onClick={() => set(p.id)} onFocus={() => set(p.id)} className="flex items-center justify-between rounded-sm text-left text-lg font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {p.name}
                <span aria-hidden className={cn("transition-transform", isOpen && "rotate-180")}>v</span>
              </button>
              <p className="flex items-baseline gap-1"><span className="text-3xl font-extrabold tabular-nums">{currency}{p.monthly}</span><span className="text-sm text-muted-foreground">/mo</span></p>
              <div id={`${uid}-${p.id}`} hidden={!isOpen} className="grid gap-3 text-sm">
                {p.description ? <p className="text-muted-foreground">{p.description}</p> : null}
                <ul className="space-y-1.5">{p.features.map((f) => <li key={f} className="flex gap-2"><span aria-hidden className="text-primary">✓</span>{f}</li>)}</ul>
                <Button onClick={() => onChoose?.(p)}>{ctaLabel(p)}</Button>
              </div>
            </article>
          );
        })}
      </div>
    );
  }
);
ExpandPricing.displayName = "ExpandPricing";
export { ExpandPricing };
