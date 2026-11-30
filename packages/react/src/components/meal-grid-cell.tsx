"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GridMeal { slot: "B" | "L" | "D"; /** Meal name. Leave out for an empty slot. */ name?: string }

export interface MealGridCellProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Day label, for example Mon. */
  day: string;
  /** Date number text. */
  date: string;
  meals: readonly GridMeal[];
  today?: boolean;
  selected?: boolean;
  onSelect?: () => void;
}

const SLOT: Record<string, string> = { B: "Breakfast", L: "Lunch", D: "Dinner" };

/** One cell of a weekly meal grid. The day and date on top, then a line for breakfast, lunch and dinner with the letter B, L or D and the meal name or a dash. Planned slots are bold, so a gap is visible without colour. Cells are buttons when a handler is given. */
const MealGridCell = React.forwardRef<HTMLDivElement, MealGridCellProps>(({ day, date, meals, today, selected, onSelect, className, ...props }, ref) => {
  const planned = meals.filter((m) => m.name).length;
  const body = (
    <>
      <span className="flex items-baseline justify-between gap-1"><span className="text-xs font-semibold uppercase tracking-wide text-foreground">{day}</span><span className={cn("text-sm font-semibold tabular-nums", today ? "rounded-md bg-foreground px-1.5 text-background" : "text-foreground")}>{date}</span></span>
      <span className="mt-1 flex flex-col gap-0.5">{meals.map((m) => (
        <span key={m.slot} className="flex items-baseline gap-1 text-xs"><span aria-hidden className="w-3 shrink-0 font-semibold text-muted-foreground">{m.slot}</span><span className={cn("min-w-0 truncate", m.name ? "font-semibold text-foreground" : "text-muted-foreground")}><span className="sr-only">{SLOT[m.slot]}: </span>{m.name ?? "-"}{!m.name && <span className="sr-only">not planned</span>}</span></span>
      ))}</span>
      <span className="mt-1 block text-xs text-muted-foreground">{planned} of {meals.length} planned</span>
    </>
  );
  const cls = cn("block w-full max-w-[11rem] rounded-md border-2 bg-card p-2 text-left", selected ? "border-foreground" : "border-border", onSelect && "hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className);
  if (onSelect) return <button type="button" aria-pressed={selected} onClick={onSelect} className={cls} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{body}</button>;
  return <div ref={ref} className={cls} {...props}>{body}</div>;
});
MealGridCell.displayName = "MealGridCell";

export { MealGridCell };
