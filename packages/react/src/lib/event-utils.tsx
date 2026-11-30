"use client";

import * as React from "react";
import { cn } from "./utils";

/* Internal helpers shared by the event ticketing and venue components. Not exported from index.ts. */

export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void): [T, (v: T) => void] {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value !== undefined ? value : inner;
  const set = React.useCallback(
    (v: T) => {
      if (value === undefined) setInner(v);
      onChange?.(v);
    },
    [value, onChange]
  );
  return [current, set];
}

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export const cardShell = "w-full rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-md";

export const pillButton = cn("min-h-11 rounded-full px-4 text-sm font-semibold transition-transform active:scale-[0.96]", focusRing);

export function Meter({ value, max, label, className, barClassName }: { value: number; max: number; label: string; className?: string; barClassName?: string }) {
  const pct = max > 0 ? clamp((value / max) * 100, 0, 100) : 0;
  return (
    <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className={cn("h-2 w-full overflow-hidden rounded-full bg-secondary", className)}>
      <div className={cn("h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none", barClassName)} style={{ width: `${pct}%` }} />
    </div>
  );
}

export const money = (n: number, currency = "$") => `${currency}${Math.round(n).toLocaleString("en-US")}`;

export function Initials({ name, className }: { name: string; className?: string }) {
  const t = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return <span aria-hidden="true" className={cn("grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground", className)}>{t}</span>;
}

/** Money in minor units to avoid float drift: 12.1 + 0.2 sums as cents. */
export const cents = (n: number) => Math.round(n * 100);
export const fmtMoney = (n: number, currency = "$") => `${n < 0 ? "-" : ""}${currency}${(Math.abs(Math.round(n * 100)) / 100).toFixed(2)}`;
export const sumMoney = (xs: readonly number[]) => xs.reduce((t, x) => t + cents(x), 0) / 100;

/** Split a number of seconds into whole hours, minutes and seconds. */
export const hms = (s: number) => {
  const t = Math.max(0, Math.floor(s));
  return { h: Math.floor(t / 3600), m: Math.floor((t % 3600) / 60), s: t % 60 };
};
