"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface PeriodOption {
  id: string;
  label: string;
  value: string;
  /** Previous-period change in percent. */
  delta?: number;
  /** Points for the small area chart under the number. */
  series: readonly number[];
}

export interface PeriodSwitchCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  title: string;
  periods: readonly PeriodOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** A metric card with 7d, 30d, 90d style tabs. The number, delta and line below all switch together. Arrow keys move between tabs. */
const PeriodSwitchCard = React.forwardRef<HTMLDivElement, PeriodSwitchCardProps>(({ title, periods, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [id, setId] = useControllable(value, defaultValue ?? periods[0]?.id ?? "", onValueChange);
  const cur = periods.find((p) => p.id === id) ?? periods[0];
  if (!cur) return null;
  const max = Math.max(...cur.series), min = Math.min(...cur.series), span = max - min || 1;
  const pts = cur.series.map((v, i) => `${(i / Math.max(cur.series.length - 1, 1)) * 100},${28 - ((v - min) / span) * 24}`).join(" ");
  const onKey = (e: React.KeyboardEvent) => {
    const i = periods.findIndex((p) => p.id === id);
    const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
    if (n == null) return;
    e.preventDefault();
    const t = periods[(n + periods.length) % periods.length];
    setId(t.id);
    (e.currentTarget.querySelector(`[data-id="${t.id}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{title}</p>
        <div role="tablist" aria-label="Period" onKeyDown={onKey} className="flex rounded-md border border-border p-0.5">
          {periods.map((p) => <button key={p.id} data-id={p.id} type="button" role="tab" aria-selected={p.id === id} tabIndex={p.id === id ? 0 : -1} onClick={() => setId(p.id)} className={cn("h-8 rounded-sm px-2.5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", p.id === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>{p.label}</button>)}
        </div>
      </div>
      <p className="mt-2 text-3xl font-semibold tabular-nums text-foreground">{cur.value}</p>
      {cur.delta != null && <p className="text-xs tabular-nums text-muted-foreground">{cur.delta >= 0 ? "Up" : "Down"} {Math.abs(cur.delta)}% on the previous period</p>}
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="mt-3 h-12 w-full" role="img" aria-label={`${title}, ${cur.label} trend`}>
        <polyline points={`0,30 ${pts} 100,30`} className="fill-primary/15 stroke-none" />
        <polyline points={pts} fill="none" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" className="stroke-primary" />
      </svg>
    </div>
  );
});
PeriodSwitchCard.displayName = "PeriodSwitchCard";

export { PeriodSwitchCard };
