"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export interface MealDay {
  day: string;
  lunch: string;
  dinner: string;
}

export interface MealPlanProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  days?: MealDay[];
  title?: string;
  subtitle?: string;
  onChange?: (cooked: string[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_DAYS: MealDay[] = [
  { day: "Mon", lunch: "Dal", dinner: "Pasta" },
  { day: "Tue", lunch: "Salad", dinner: "Curry" },
  { day: "Wed", lunch: "Wraps", dinner: "Soup" },
  { day: "Thu", lunch: "Rice", dinner: "Tacos" },
  { day: "Fri", lunch: "Toast", dinner: "Pizza" },
];

const MealPlan = React.forwardRef<HTMLDivElement, MealPlanProps>(
  ({ className, days = DEFAULT_DAYS, title = "This week", subtitle = "Meal plan", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [cooked, setCooked] = React.useState<string[]>([]);

    const toggle = (key: string) => {
      const next = cooked.includes(key) ? cooked.filter((k) => k !== key) : [...cooked, key];
      setCooked(next);
      onChange?.(next);
    };

    const cell = (day: string, slot: "lunch" | "dinner", name: string) => {
      const key = `${day}-${slot}`;
      const done = cooked.includes(key);
      return (
        <motion.button
          type="button"
          aria-pressed={done}
          aria-label={`${slot} ${name}`}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          transition={{ duration: 0.15, ease: EASE_OUT }}
          onClick={() => toggle(key)}
          className={cn(
            "flex-1 min-w-0 truncate rounded-md px-1.5 py-1 text-left font-serif text-base outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
            done ? "bg-foreground text-background line-through decoration-background/60" : "text-foreground hover:bg-muted"
          )}
        >
          {name}
        </motion.button>
      );
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
            {cooked.length}/{days.length * 2}
          </span>
        </div>

        <div className="flex items-center gap-1 border-b border-border py-1.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          <span className="w-8 shrink-0" />
          <span className="flex-1 px-1.5">Lunch</span>
          <span className="flex-1 px-1.5">Dinner</span>
        </div>

        <ul className="divide-y divide-dashed divide-border">
          {days.map((d) => (
            <li key={d.day} className="flex items-center gap-1 py-1.5">
              <span className="w-8 shrink-0 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{d.day}</span>
              {cell(d.day, "lunch", d.lunch)}
              {cell(d.day, "dinner", d.dinner)}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
MealPlan.displayName = "MealPlan";

export { MealPlan };
export default MealPlan;
