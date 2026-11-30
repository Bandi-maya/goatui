"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { formatQuantity, scaleQuantity } from "./food-utils";
import { ServingsStepper } from "./servings-stepper";

export interface ScalableIngredient {
  id: string;
  name: string;
  quantity?: number;
  unit?: string;
  note?: string;
}

export interface IngredientScalerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  ingredients: readonly ScalableIngredient[];
  /** Servings the quantities are written for. */
  baseServings: number;
  servings?: number;
  defaultServings?: number;
  onServingsChange?: (servings: number) => void;
  /** Let people tick ingredients off. */
  checkable?: boolean;
  emptyText?: string;
}

/** Ingredient list that rescales quantities when servings change, with cooking fractions and optional checkboxes. */
const IngredientScaler = React.forwardRef<HTMLDivElement, IngredientScalerProps>(({ ingredients, baseServings, servings, defaultServings, onServingsChange, checkable = false, emptyText = "No ingredients.", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultServings ?? baseServings);
  const [done, setDone] = React.useState<Set<string>>(new Set());
  const n = servings ?? inner;
  const toggle = (id: string) => setDone((s) => { const x = new Set(s); x.has(id) ? x.delete(id) : x.add(id); return x; });
  return (
    <div ref={ref} className={cn("space-y-3", className)} {...props}>
      <ServingsStepper value={n} onValueChange={(v) => { if (servings === undefined) setInner(v); onServingsChange?.(v); }} />
      {ingredients.length === 0 ? (
        <p className="text-xs text-muted-foreground">{emptyText}</p>
      ) : (
        <ul className="divide-y divide-border">
          {ingredients.map((i) => {
            const qty = i.quantity === undefined ? "" : formatQuantity(scaleQuantity(i.quantity, baseServings, n));
            const text = (
              <>
                <span className="w-20 shrink-0 tabular-nums font-medium">{qty}{i.unit ? ` ${i.unit}` : ""}</span>
                <span className={cn("min-w-0", done.has(i.id) && "text-muted-foreground line-through")}>
                  {i.name}
                  {i.note && <span className="text-muted-foreground">, {i.note}</span>}
                </span>
              </>
            );
            return (
              <li key={i.id} className="py-2 text-sm">
                {checkable ? (
                  <label className="flex min-h-8 cursor-pointer items-baseline gap-2">
                    <input type="checkbox" checked={done.has(i.id)} onChange={() => toggle(i.id)} className="size-4 accent-primary" />
                    {text}
                  </label>
                ) : (
                  <div className="flex items-baseline gap-2">{text}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
IngredientScaler.displayName = "IngredientScaler";

export { IngredientScaler };
