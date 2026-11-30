"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RoiCalculatorCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  "aria-label": string;
  title?: string;
  sub?: string;
  teamSize?: number;
  hoursPerWeek?: number;
  hourlyRate?: number;
  defaultTeamSize?: number;
  defaultHoursPerWeek?: number;
  defaultHourlyRate?: number;
  onValuesChange?: (values: { teamSize: number; hoursPerWeek: number; hourlyRate: number }) => void;
  currency?: string;
  resultLabel?: string;
  yearlyLabel?: string;
  hoursLabel?: string;
}

function Field({ label, value, min, max, step = 1, prefix = "", suffix = "", onChange }: { label: string; value: number; min: number; max: number; step?: number; prefix?: string; suffix?: string; onChange: (n: number) => void }) {
  const id = React.useId();
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-foreground">{label}</label>
        <span className="text-sm font-semibold tabular-nums text-foreground">{prefix}{value.toLocaleString()}{suffix}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 h-11 w-full cursor-pointer accent-primary"
      />
    </div>
  );
}

/** ROI calculator card: three range inputs roll up into hours and money saved. */
const RoiCalculatorCard = React.forwardRef<HTMLElement, RoiCalculatorCardProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      title = "What would it save?",
      sub,
      teamSize,
      hoursPerWeek,
      hourlyRate,
      defaultTeamSize = 5,
      defaultHoursPerWeek = 3,
      defaultHourlyRate = 60,
      onValuesChange,
      currency = "$",
      resultLabel = "Saved per month",
      yearlyLabel = "Per year",
      hoursLabel = "hours / month",
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState({ teamSize: defaultTeamSize, hoursPerWeek: defaultHoursPerWeek, hourlyRate: defaultHourlyRate });
    const vals = { teamSize: teamSize ?? inner.teamSize, hoursPerWeek: hoursPerWeek ?? inner.hoursPerWeek, hourlyRate: hourlyRate ?? inner.hourlyRate };
    const setVal = (k: keyof typeof vals) => (n: number) => {
      const next = { ...vals, [k]: n };
      setInner(next);
      onValuesChange?.(next);
    };
    const hours = vals.teamSize * vals.hoursPerWeek * 4;
    const monthly = hours * vals.hourlyRate;
    const fmt = (n: number) => `${currency}${Math.round(n).toLocaleString()}`;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
            <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">{title}</h2>
            {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
            <div className="mt-4 space-y-3">
              <Field label="Team size" value={vals.teamSize} min={1} max={100} onChange={setVal("teamSize")} />
              <Field label="Hours saved each week, per person" value={vals.hoursPerWeek} min={1} max={40} onChange={setVal("hoursPerWeek")} />
              <Field label="Average hourly cost" value={vals.hourlyRate} min={10} max={500} step={5} prefix={currency} onChange={setVal("hourlyRate")} />
            </div>
            <div aria-live="polite" className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-muted/50 p-4">
              <div>
                <p className="text-xs text-muted-foreground">{resultLabel}</p>
                <p className="mt-0.5 text-xl font-semibold tabular-nums tracking-tight text-foreground sm:text-2xl">{fmt(monthly)}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{yearlyLabel}: {fmt(monthly * 12)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{hoursLabel}</p>
                <p className="mt-0.5 text-xl font-semibold tabular-nums tracking-tight text-foreground sm:text-2xl">{hours.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
RoiCalculatorCard.displayName = "RoiCalculatorCard";

export { RoiCalculatorCard };
