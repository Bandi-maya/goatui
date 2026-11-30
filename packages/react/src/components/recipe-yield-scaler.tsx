"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RecipeYieldScalerProps extends Base {
  servings: number;
  /** Ingredients at one serving, with amounts. */
  items: { id: string; name: string; amount: number; unit?: string }[];
  onServingsChange: (servings: number) => void;
}

/** Servings stepper that scales ingredient amounts. The app owns the serving count. */
export const RecipeYieldScaler = React.forwardRef<HTMLDivElement, RecipeYieldScalerProps>(({ servings, items, onServingsChange, className, label, ...props }, ref) => {
  const b = "grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:bg-muted disabled:opacity-40 active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const fmt = (n: number) => String(Math.round(n * 100) / 100);
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-2"><span className="w-0 min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{label ?? "Servings"}</span>
        <button type="button" disabled={servings <= 1} onClick={() => onServingsChange(servings - 1)} aria-label="Fewer servings" className={b}>{"\u2212"}</button>
        <span className="w-6 text-center text-sm font-bold tabular-nums text-foreground" aria-live="polite">{servings}</span>
        <button type="button" onClick={() => onServingsChange(servings + 1)} aria-label="More servings" className={b}>+</button></div>
      <ul className="m-0 mt-2 grid list-none gap-1 p-0">{items.map((i) => <li key={i.id} className="flex justify-between gap-2 text-xs"><span className="min-w-0 truncate text-foreground">{i.name}</span><span className="shrink-0 tabular-nums text-muted-foreground">{fmt(i.amount * servings)}{i.unit ? ` ${i.unit}` : ""}</span></li>)}</ul>
    </div>
  );
});
RecipeYieldScaler.displayName = "RecipeYieldScaler";
