"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export type ForecastUnit = "C" | "F";

export interface ForecastHour { label: string; tempC: number; rainPct?: number }
export interface ForecastDay { label: string; highC: number; lowC: number; summary: string }

export interface ForecastWidgetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  place: string;
  tempC: number;
  summary: string;
  hours?: readonly ForecastHour[];
  days?: readonly ForecastDay[];
  unit?: ForecastUnit;
  defaultUnit?: ForecastUnit;
  onUnitChange?: (u: ForecastUnit) => void;
}

/** Weather from numbers only, no icons from a feed. Current temp, an hourly strip with rain chance bars, and a day list. Celsius or Fahrenheit. */
const ForecastWidget = React.forwardRef<HTMLDivElement, ForecastWidgetProps>(({ place, tempC, summary, hours = [], days = [], unit, defaultUnit = "C", onUnitChange, className, ...props }, ref) => {
  const [u, setU] = useControllable<ForecastUnit>(unit, defaultUnit, onUnitChange);
  const t = (c: number) => Math.round(u === "C" ? c : (c * 9) / 5 + 32);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-sm text-muted-foreground">{place}</p><p className="text-4xl font-semibold tabular-nums text-foreground">{t(tempC)}&deg;</p><p className="text-sm text-foreground">{summary}</p></div>
        <div role="group" aria-label="Unit" className="flex overflow-hidden rounded-md border border-border">
          {(["C", "F"] as const).map((x) => <button key={x} type="button" aria-pressed={u === x} onClick={() => setU(x)} className={cn("h-9 w-9 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", u === x ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>&deg;{x}</button>)}
        </div>
      </div>
      {hours.length > 0 && (
        <ul className="mt-4 flex gap-3 overflow-x-auto border-t border-border pt-3">
          {hours.map((h) => (
            <li key={h.label} className="flex w-12 shrink-0 flex-col items-center gap-1 text-xs">
              <span className="text-muted-foreground">{h.label}</span>
              <span className="tabular-nums text-foreground">{t(h.tempC)}&deg;</span>
              <span aria-hidden className="flex h-8 w-1.5 items-end overflow-hidden rounded-full bg-muted"><span className="w-full rounded-full bg-primary" style={{ height: `${h.rainPct ?? 0}%` }} /></span>
              <span className="tabular-nums text-muted-foreground">{h.rainPct ?? 0}%</span>
            </li>
          ))}
        </ul>
      )}
      {days.length > 0 && (
        <ul className="mt-3 divide-y divide-border border-t border-border">
          {days.map((d) => <li key={d.label} className="flex items-center gap-3 py-2 text-sm"><span className="w-12 text-muted-foreground">{d.label}</span><span className="min-w-0 flex-1 truncate text-foreground">{d.summary}</span><span className="tabular-nums text-foreground">{t(d.highC)}&deg;</span><span className="w-8 text-right tabular-nums text-muted-foreground">{t(d.lowC)}&deg;</span></li>)}
        </ul>
      )}
    </div>
  );
});
ForecastWidget.displayName = "ForecastWidget";

export { ForecastWidget };
