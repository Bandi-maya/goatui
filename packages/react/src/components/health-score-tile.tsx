"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HealthFactor { id: string; label: string; /** 0 to 100 */ value: number }
export interface HealthScoreTileProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  account: string;
  /** 0 to 100 */
  score: number;
  factors: HealthFactor[];
  /** Points gained or lost since the last reading. */
  change?: number;
}

const band = (s: number) => (s >= 70 ? { w: "Healthy", c: "text-emerald-600 dark:text-emerald-400", s: "stroke-emerald-500", b: "bg-emerald-500" } : s >= 40 ? { w: "Watch", c: "text-amber-600 dark:text-amber-400", s: "stroke-amber-500", b: "bg-amber-500" } : { w: "At risk", c: "text-red-600 dark:text-red-400", s: "stroke-red-500", b: "bg-red-500" });
const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

/** A customer health tile: a three-quarter dial with the score, a band word (Healthy, Watch, At risk) and the factors that make it up as thin bars. */
const HealthScoreTile = React.forwardRef<HTMLElement, HealthScoreTileProps>(({ account, score, factors, change, className, ...props }, ref) => {
  const s = clamp(score);
  const t = band(s);
  const r = 40;
  const arc = 2 * Math.PI * r * 0.75;
  return (
    <section ref={ref} aria-label={account + " health"} className={cn("w-[22rem] max-w-full rounded-3xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-center gap-4">
        <div role="meter" aria-label="Health score" aria-valuemin={0} aria-valuemax={100} aria-valuenow={s} className="relative h-24 w-24 shrink-0">
          <svg viewBox="0 0 100 100" aria-hidden className="h-full w-full -rotate-[225deg]"><circle cx="50" cy="50" r={r} fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-muted" strokeDasharray={arc + " 999"} /><circle cx="50" cy="50" r={r} fill="none" strokeWidth="9" strokeLinecap="round" className={cn("transition-[stroke-dasharray] duration-300 ease-out", t.s)} strokeDasharray={(arc * s) / 100 + " 999"} /></svg>
          <span className="absolute inset-0 flex items-center justify-center text-2xl font-semibold tabular-nums">{s}</span>
        </div>
        <div className="min-w-0">
          <p className="m-0 truncate text-sm font-medium text-muted-foreground">{account}</p>
          <p className={cn("m-0 text-lg font-semibold", t.c)}>{t.w}</p>
          {change !== undefined && change !== 0 && <p className="m-0 text-xs tabular-nums text-muted-foreground">{change > 0 ? "+" : "-"}{Math.abs(change)} since last month</p>}
        </div>
      </div>
      <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">
        {factors.map((f) => {
          const v = clamp(f.value);
          return (
            <li key={f.id} className="list-none">
              <div className="mb-1 flex items-center justify-between gap-3 text-xs"><span className="truncate text-foreground">{f.label}</span><span className="tabular-nums text-muted-foreground">{v}</span></div>
              <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", band(v).b)} style={{ width: v + "%" }} /></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
});
HealthScoreTile.displayName = "HealthScoreTile";
export { HealthScoreTile };
