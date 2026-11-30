"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import type { PricingPlanData } from "../lib/pricing-types";
import { Button } from "./button";

export interface DeckPricingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  plans: PricingPlanData[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  currency?: string;
  onChoose?: (plan: PricingPlanData) => void;
}

/** Tabs pick which plan card sits on top of a stacked deck. Arrow keys move between tabs. */
const DeckPricing = React.forwardRef<HTMLDivElement, DeckPricingProps>(
  ({ plans, value, defaultValue, onValueChange, currency = "$", onChoose, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? plans[0]?.id);
    const active = value ?? inner;
    const n = plans.length;
    const ai = Math.max(0, plans.findIndex((p) => p.id === active));
    const uid = React.useId();
    const tabs = React.useRef<Array<HTMLButtonElement | null>>([]);
    const set = (i: number, focus = false) => {
      const id = plans[(i + n) % n].id;
      setInner(id);
      onValueChange?.(id);
      if (focus) tabs.current[(i + n) % n]?.focus();
    };
    return (
      <div ref={ref} className={cn("grid gap-6 md:grid-cols-2", className)} {...props}>
        <div role="tablist" aria-label="Plans" className="flex flex-wrap content-start gap-2" onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); set(ai + 1, true); }
          if (e.key === "ArrowLeft") { e.preventDefault(); set(ai - 1, true); }
        }}>
          {plans.map((p, i) => (
            <button key={p.id} ref={(el) => { tabs.current[i] = el; }} role="tab" type="button" id={`${uid}-t-${p.id}`} aria-controls={`${uid}-p-${p.id}`} aria-selected={p.id === active} tabIndex={p.id === active ? 0 : -1} onClick={() => set(i)} className={cn("rounded-full border px-4 py-1.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", p.id === active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground")}>
              {p.name}
            </button>
          ))}
        </div>
        <div className="relative min-h-[22rem] pt-12">
          {plans.map((p, i) => {
            const d = (i - ai + n) % n;
            return (
              <article
                key={p.id}
                role="tabpanel"
                id={`${uid}-p-${p.id}`}
                aria-labelledby={`${uid}-t-${p.id}`}
                hidden={false}
                aria-hidden={d !== 0}
                data-depth={d}
                style={{ transform: `translateY(${d * -24}px) scale(${1 - d * 0.06}) rotate(${d === 0 ? 0 : d % 2 ? 2 : -2}deg)`, zIndex: n - d }}
                className="absolute inset-x-0 bottom-0 grid gap-3 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm transition-transform duration-300 motion-reduce:transition-none"
              >
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="flex items-baseline gap-1"><span className="text-4xl font-extrabold tabular-nums">{currency}{p.monthly}</span><span className="text-sm text-muted-foreground">/mo</span></p>
                <ul className="space-y-1.5 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><span aria-hidden className="text-primary">✓</span>{f}</li>)}</ul>
                <Button tabIndex={d === 0 ? 0 : -1} onClick={() => onChoose?.(p)}>Choose {p.name}</Button>
              </article>
            );
          })}
        </div>
      </div>
    );
  }
);
DeckPricing.displayName = "DeckPricing";
export { DeckPricing };
