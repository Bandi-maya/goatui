"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const money = (n: number, currency: string, locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
export interface SwitchPlan { id: string; name: string; /** Price per period. */ price: number; /** Short feature lines. */ features: string[] }
export interface PlanSwitchRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  current: SwitchPlan;
  target: SwitchPlan;
  /** Period word, for example "month". */
  period?: string;
  /** When the change applies, for example "Starting Jan 3". */
  effective?: string;
  onSwitch: () => void;
  loading?: boolean;
  currency?: string;
  locale?: string;
}

/** Side by side current and new plan with the price difference and a Switch action. */
export const PlanSwitchRow = React.forwardRef<HTMLDivElement, PlanSwitchRowProps>(({ current, target, period = "month", effective, onSwitch, loading, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const diff = target.price - current.price;
  const col = (p: SwitchPlan, tag: string, on: boolean) => (
    <div className={cn("grid content-start gap-1 rounded-xl border p-3", on ? "border-primary" : "border-border")}>
      <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{tag}</span>
      <span className="text-sm font-semibold text-foreground">{p.name}</span>
      <span className="text-lg font-bold tabular-nums text-foreground">{money(p.price, currency, locale)}<span className="text-xs font-normal text-muted-foreground">/{period}</span></span>
      <ul className="m-0 grid list-none gap-0.5 p-0">{p.features.map((f) => <li key={f} className="text-xs text-muted-foreground">{f}</li>)}</ul>
    </div>
  );
  return (
    <section ref={ref} aria-label={label ?? "Switch plan"} className={cn("box-border grid w-full max-w-lg gap-3", className)} {...props}>
      <div className="grid grid-cols-2 gap-2">{col(current, "Current", false)}{col(target, "New", true)}</div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">{diff === 0 ? "Same price" : <><strong className={cn("tabular-nums", diff > 0 ? "text-foreground" : "text-success")}>{diff > 0 ? "+" : "-"}{money(Math.abs(diff), currency, locale)}</strong> per {period}</>}{effective && ` · ${effective}`}</span>
        <button type="button" disabled={loading} aria-busy={loading || undefined} onClick={onSwitch} className="h-9 appearance-none rounded-lg border-0 bg-primary px-4 text-xs font-semibold text-primary-foreground active:scale-95 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{loading ? "Switching" : `Switch to ${target.name}`}</button>
      </div>
    </section>
  );
});
PlanSwitchRow.displayName = "PlanSwitchRow";
