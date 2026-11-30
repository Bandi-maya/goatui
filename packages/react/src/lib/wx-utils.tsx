"use client";

import * as React from "react";
import { cn } from "./utils";

/* Internal helpers shared by the weather and environment components. Not exported from index.ts. */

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

export const deg = (n: number) => `${Math.round(n)}°`;

const POINTS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
/** 16-point compass name for a bearing in degrees. */
export const cardinal = (d: number) => POINTS[Math.round((((d % 360) + 360) % 360) / 22.5) % 16];

/** "HH:MM" to minutes after midnight, or NaN. */
export const toMinutes = (t: string) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t);
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
};
