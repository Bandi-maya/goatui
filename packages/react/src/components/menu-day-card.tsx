"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DayMeal { id: string; slot: string; /** Leave out for an empty slot. */ name?: string; kcal?: number; eaten?: boolean }

export interface MenuDayCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  day: string;
  /** Marks the card as today. */
  today?: boolean;
  meals: readonly DayMeal[];
  onMealSelect?: (id: string) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** One day of a meal plan with a row per slot. Each planned meal says Eaten or Planned with a mark, empty slots say Add meal, and the footer totals the planned kcal. */
const MenuDayCard = React.forwardRef<HTMLElement, MenuDayCardProps>(({ day, today = false, meals, onMealSelect, className, ...props }, ref) => {
  const planned = meals.filter((m) => m.name), kcal = planned.reduce((a, m) => a + (m.kcal ?? 0), 0), eaten = planned.filter((m) => m.eaten).length;
  return (
    <article ref={ref} aria-label={`${day}${today ? ", today" : ""}`} className={cn("w-full max-w-xs rounded-md border bg-card p-3", today ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-baseline justify-between"><h3 className="text-sm font-semibold text-foreground">{day}</h3>{today && <span className="rounded-md border border-foreground px-1.5 text-xs font-semibold text-foreground">Today</span>}</div>
      <ul className="mt-2 flex flex-col gap-1.5">
        {meals.map((m) => (
          <li key={m.id}>
            <button type="button" onClick={() => onMealSelect?.(m.id)} aria-label={m.name ? `${m.slot}: ${m.name}, ${m.eaten ? "eaten" : "planned"}` : `Add meal for ${m.slot}`} className={cn("flex min-h-12 w-full items-center gap-2 rounded-md border px-2 text-left", m.name ? "border-border" : "border-dashed border-border", "hover:bg-muted", focus)}>
              <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-foreground", m.eaten ? "bg-foreground text-background" : "text-transparent")}><svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg></span>
              <span className="min-w-0 flex-1"><span className="block text-xs text-muted-foreground">{m.slot}</span><span className={cn("block truncate text-sm", m.name ? "font-semibold text-foreground" : "text-muted-foreground")}>{m.name ?? "Add meal"}</span></span>
              {m.name && <span className="shrink-0 text-right text-xs tabular-nums text-muted-foreground">{m.kcal !== undefined && <span className="block">{m.kcal} kcal</span>}<span className="font-semibold text-foreground">{m.eaten ? "Eaten" : "Planned"}</span></span>}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground"><span className="font-semibold tabular-nums text-foreground">{kcal} kcal</span> planned, {eaten} of {planned.length} eaten</p>
    </article>
  );
});
MenuDayCard.displayName = "MenuDayCard";

export { MenuDayCard };
