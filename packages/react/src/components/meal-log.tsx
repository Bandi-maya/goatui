"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell, focusRing } from "../lib/health-utils";

export interface MealItem {
  label: string;
  kcal: number;
}

export interface Meal {
  id: string;
  name: string;
  time?: string;
  items: readonly MealItem[];
}

export interface MealLogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  meals: readonly Meal[];
  /** Daily calorie goal. */
  goal: number;
  onAdd?: (mealId: string) => void;
}

/** A day's meals with calories per meal and a total against the goal. */
const MealLog = React.forwardRef<HTMLDivElement, MealLogProps>(({ meals, goal, onAdd, className, ...props }, ref) => {
  const sum = (m: Meal) => m.items.reduce((a, i) => a + i.kcal, 0);
  const total = meals.reduce((a, m) => a + sum(m), 0);
  const over = total > goal;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[400px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <strong className="text-sm">Meals</strong>
        <span role="status" className={cn("text-sm tabular-nums", over && "text-destructive")}>{total} / {goal} kcal{over ? ` · ${total - goal} over` : ""}</span>
      </div>
      <Meter label="Calories" value={total} max={goal} className="mt-2" barClassName={over ? "bg-destructive" : undefined} />
      <ul className="mt-3 divide-y divide-border">
        {meals.map((m) => (
          <li key={m.id} className="py-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium">{m.name}{m.time ? <span className="ml-2 text-xs font-normal text-muted-foreground">{m.time}</span> : null}</span>
              <span className="text-xs tabular-nums text-muted-foreground">{sum(m)} kcal</span>
            </div>
            {m.items.length ? (
              <ul className="mt-1 text-xs text-muted-foreground">
                {m.items.map((it, i) => (
                  <li key={i} className="flex justify-between"><span>{it.label}</span><span className="tabular-nums">{it.kcal}</span></li>
                ))}
              </ul>
            ) : null}
            {onAdd ? <button type="button" onClick={() => onAdd(m.id)} className={cn("min-h-11 text-xs font-medium text-primary", focusRing)}>Add to {m.name.toLowerCase()}</button> : null}
          </li>
        ))}
      </ul>
    </div>
  );
});
MealLog.displayName = "MealLog";

export { MealLog };
