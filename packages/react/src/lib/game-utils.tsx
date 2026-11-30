"use client";

import * as React from "react";
import { cn } from "./utils";

/* Internal helpers shared by the gaming and esports components. Not exported from index.ts. */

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

export type Rarity = "common" | "uncommon" | "rare" | "legendary";

/** Rarity maps to neutral, emerald, blue and amber tokens. The name is always written out as well. */
export const RARITY: Record<Rarity, { label: string; border: string; text: string }> = {
  common: { label: "Common", border: "border-border", text: "text-muted-foreground" },
  uncommon: { label: "Uncommon", border: "border-success", text: "text-success" },
  rare: { label: "Rare", border: "border-info", text: "text-info" },
  legendary: { label: "Legendary", border: "border-warning", text: "text-warning" },
};

export const compact = (n: number) => (n >= 1_000_000 ? `${+(n / 1_000_000).toFixed(1)}M` : n >= 10_000 ? `${Math.round(n / 1000)}k` : n >= 1000 ? `${+(n / 1000).toFixed(1)}k` : String(n));
export const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
