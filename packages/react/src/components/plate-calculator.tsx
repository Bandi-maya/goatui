"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlateCalculatorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  /** Target total weight. */
  targetWeight?: number;
  /** Bar weight. */
  barWeight?: number;
  /** Available plate sizes. */
  plates?: number[];
  unit?: string;
}

function platesPerSide(target: number, bar: number, available: number[]): { size: number; count: number }[] {
  let remaining = (target - bar) / 2;
  const out: { size: number; count: number }[] = [];
  for (const size of [...available].sort((a, b) => b - a)) {
    if (remaining <= 0) break;
    const count = Math.floor((remaining + 1e-9) / size);
    if (count > 0) {
      out.push({ size, count });
      remaining -= count * size;
    }
  }
  return out;
}

/** Plate calculator: plates per side to load for a target barbell weight. */
export const PlateCalculator = React.forwardRef<HTMLDivElement, PlateCalculatorProps>(function PlateCalculator(
  { className, targetWeight = 0, barWeight = 20, plates = [25, 20, 15, 10, 5, 2.5, 1.25], unit = "kg", ...props }, ref
) {
  const perSide = platesPerSide(targetWeight, barWeight, plates);
  const loaded = barWeight + 2 * perSide.reduce((s, p) => s + p.size * p.count, 0);
  const short = Math.round((targetWeight - loaded) * 100) / 100;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">
        <span className="tabular-nums">{targetWeight} {unit}</span>
        <span className="ml-1.5 text-xs font-normal tabular-nums text-muted-foreground">on a {barWeight} {unit} bar</span>
      </p>
      <ul className="mt-2.5 space-y-1">
        {perSide.map((p) => (
          <li key={p.size} className="flex items-center gap-2 text-sm">
            <span aria-hidden="true" className="h-3 rounded-full bg-primary" style={{ width: `${Math.max(10, Math.min(64, p.size * 2.2))}px` }} />
            <span className="tabular-nums text-foreground">{p.count} x {p.size} {unit}</span>
          </li>
        ))}
        {perSide.length === 0 && <li className="text-sm text-muted-foreground">Bar only</li>}
      </ul>
      <p className="mt-2 text-xs tabular-nums text-muted-foreground">
        per side{short > 0 ? ` · ${short} ${unit} short with these plates` : ""}
      </p>
    </div>
  );
});
