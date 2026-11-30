"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const MEALS = [
  { id: "standard", name: "Standard", note: "chicken or pasta" },
  { id: "veg", name: "Vegetarian", note: "served first" },
  { id: "gluten-free", name: "Gluten-free", note: "sealed tray" },
] as const;

/** Pick your in-flight meal before the cart rolls out. */
export interface MealPreferenceRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  defaultMeal?: string;
  cutoffLabel?: string;
  onChange?: (meal: string) => void;
}

export const MealPreferenceRow = React.forwardRef<HTMLDivElement, MealPreferenceRowProps>(
  function MealPreferenceRow(
    {
      className,
      defaultMeal = "standard",
      cutoffLabel = "24 h before departure",
      onChange,
      ...props
    },
    ref
  ) {
    const [meal, setMeal] = React.useState(defaultMeal);
    const current = MEALS.find((m) => m.id === meal) ?? MEALS[0];

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">In-flight meal</p>
        <div role="radiogroup" aria-label="Meal preference" className="mt-2 flex gap-2">
          {MEALS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={m.id === meal}
              onClick={() => {
                setMeal(m.id);
                onChange?.(m.id);
              }}
              className={cn(
                "flex-1 rounded-md border px-2 py-1.5 text-xs font-medium",
                m.id === meal
                  ? "border-primary bg-primary/5 text-foreground"
                  : "border-border bg-transparent text-muted-foreground"
              )}
            >
              {m.name}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current.name}: {current.note}. Changeable until {cutoffLabel}.
        </p>
      </div>
    );
  }
);

export default MealPreferenceRow;
