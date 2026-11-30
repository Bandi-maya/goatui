"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WalkPriceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price per walker. */
  price: number;
  /** Deposit per walker. */
  deposit: number;
  /** Walkers in the booking. */
  walkers: number;
  /** Balance due date text, for example 6 weeks before the walk. */
  balanceDue?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled plan, deposit or full. */
  plan?: "deposit" | "full";
  /** Initial plan when uncontrolled. Defaults to deposit. */
  defaultPlan?: "deposit" | "full";
  /** Called with the plan when the choice changes. */
  onPlanChange?: (plan: "deposit" | "full") => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A price and deposit row. Two radio choices, Pay deposit and Pay in full, each with the amount due now for the whole party. The balance and its due date are written out for the deposit plan. Amounts are worked from the props, nothing is charged. */
const WalkPriceRow = React.forwardRef<HTMLDivElement, WalkPriceRowProps>(({ price, deposit, walkers, balanceDue, currency = "$", plan, defaultPlan = "deposit", onPlanChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<"deposit" | "full">(defaultPlan);
  const cur = plan ?? inner;
  const total = price * walkers;
  const dep = deposit * walkers;
  const pick = (p: "deposit" | "full") => { if (plan === undefined) setInner(p); onPlanChange?.(p); };
  const opt = (id: "deposit" | "full", name: string, due: number, extra: string) => {
    const on = cur === id;
    return (
      <button type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => pick(id)} onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); pick(id === "deposit" ? "full" : "deposit"); } }} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
        <span><span className="block text-sm font-semibold text-foreground">{name}, {money(due, currency)} now</span><span className="block break-words text-xs text-muted-foreground">{extra}</span></span>
        {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
      </button>
    );
  };
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <p className="mb-1 text-sm font-semibold text-foreground">{walkers} {walkers === 1 ? "walker" : "walkers"}, {money(price, currency)} each, {money(total, currency)} in all</p>
      <div role="radiogroup" aria-label="Payment plan" className="flex flex-col gap-2">
        {opt("deposit", "Pay deposit", dep, `Balance ${money(total - dep, currency)}${balanceDue ? `, due ${balanceDue}` : ""}`)}
        {opt("full", "Pay in full", total, "Nothing more to pay")}
      </div>
    </div>
  );
});
WalkPriceRow.displayName = "WalkPriceRow";

export { WalkPriceRow };
