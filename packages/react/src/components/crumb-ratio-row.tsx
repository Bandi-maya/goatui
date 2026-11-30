"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrumbIngredient {
  id: string;
  /** Ingredient as written, for example Water. */
  name: string;
  /** Weight in grams. */
  grams: number;
}

export interface CrumbRatioRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ingredients of the dough. */
  ingredients: CrumbIngredient[];
  /** Id of the flour the percents are worked from. */
  baseId: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A dough ratio row. Each ingredient with its weight in grams and its percent of the flour weight (Water 700 g, 70%), a bar for the percent, and a line with the total dough (Total 1850 g, 4 ingredients). The percents are worked from the weights in props, nothing is advised. */
const CrumbRatioRow = React.forwardRef<HTMLDivElement, CrumbRatioRowProps>(({ ingredients, baseId, className, ...props }, ref) => {
  const base = ingredients.find((i) => i.id === baseId)?.grams ?? 0;
  const pct = (g: number) => (base > 0 ? Math.round((g / base) * 1000) / 10 : 0);
  const top = Math.max(100, ...ingredients.map((i) => pct(i.grams)));
  const total = ingredients.reduce((a, i) => a + i.grams, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {ingredients.map((i) => (
          <li key={i.id}>
            <div className="flex items-center justify-between gap-2 text-xs text-foreground"><span className="text-sm font-semibold">{i.name}{i.id === baseId ? " (base)" : ""}</span><span className="font-semibold">{i.grams} g, {pct(i.grams)}%</span></div>
            <div aria-hidden className="mt-1 h-2 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${Math.min(100, (pct(i.grams) / top) * 100)}%` }} /></div>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">Total {total} g, {plural(ingredients.length, "ingredient")}</p>
    </div>
  );
});
CrumbRatioRow.displayName = "CrumbRatioRow";

export { CrumbRatioRow };
