"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScaledIngredientRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  name: string;
  /** Amount for the base servings. */
  amount: number;
  unit?: string;
  baseServings: number;
  servings: number;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const FR: [number, string][] = [[0.25, "\u00BC"], [0.33, "\u2153"], [0.5, "\u00BD"], [0.66, "\u2154"], [0.75, "\u00BE"]];
/** Format a scaled amount: whole numbers stay whole, common fractions use fraction glyphs, anything else gets one decimal. */
export function formatAmount(v: number): string {
  const whole = Math.floor(v + 0.001), frac = v - whole;
  if (frac < 0.05 || frac > 0.95) return String(Math.round(v));
  const hit = FR.find(([f]) => Math.abs(frac - f) < 0.04);
  if (hit) return `${whole > 0 ? whole : ""}${hit[1]}`;
  return (Math.round(v * 10) / 10).toString();
}

/** An ingredient whose amount follows the servings. The scaled amount is large, a quiet note shows the original when it changed, and the row ticks off as it goes into the pan. */
const ScaledIngredientRow = React.forwardRef<HTMLLIElement, ScaledIngredientRowProps>(({ name, amount, unit = "", baseServings, servings, checked, defaultChecked = false, onCheckedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultChecked), on = checked ?? inner, scaled = baseServings > 0 ? (amount * servings) / baseServings : amount, changed = servings !== baseServings;
  return (
    <li ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card", className)} {...props}>
      <label className="flex min-h-12 cursor-pointer items-center gap-3 px-3 py-1.5">
        <input type="checkbox" checked={on} onChange={() => { setInner(!on); onCheckedChange?.(!on); }} className="peer sr-only" />
        <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{on && <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
        <span className={cn("w-20 shrink-0 text-base font-semibold tabular-nums", on ? "text-muted-foreground line-through" : "text-foreground")}>{formatAmount(scaled)}{unit && <span className="ml-1 text-sm font-normal">{unit}</span>}</span>
        <span className={cn("min-w-0 flex-1 break-words text-sm", on ? "text-muted-foreground line-through" : "text-foreground")}>{name}{changed && <span className="block text-xs text-muted-foreground">was {formatAmount(amount)}{unit ? ` ${unit}` : ""} for {baseServings}</span>}</span>
      </label>
    </li>
  );
});
ScaledIngredientRow.displayName = "ScaledIngredientRow";

export { ScaledIngredientRow };
