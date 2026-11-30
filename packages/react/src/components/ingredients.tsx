"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";
import { motion, useReducedMotion } from "framer-motion";

export interface Ingredient {
  name: string;
  /** Amount for the base number of servings. */
  amount: number;
  unit?: string;
}

export interface IngredientsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: Ingredient[];
  baseServings?: number;
  title?: string;
  subtitle?: string;
  onChange?: (servings: number) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ITEMS: Ingredient[] = [
  { name: "Flour", amount: 200, unit: "g" },
  { name: "Milk", amount: 300, unit: "ml" },
  { name: "Eggs", amount: 2 },
  { name: "Butter", amount: 30, unit: "g" },
  { name: "Salt", amount: 0.5, unit: "tsp" },
];

const fmt = (n: number) => {
  const r = Math.round(n * 4) / 4;
  return Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/0$/, "");
};

const Ingredients = React.forwardRef<HTMLDivElement, IngredientsProps>(
  ({ className, items = DEFAULT_ITEMS, baseServings = 4, title = "Pancakes", subtitle = "Ingredients", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [servings, setServings] = React.useState(baseServings);

    const bump = (d: number) => {
      const n = Math.min(12, Math.max(1, servings + d));
      setServings(n);
      onChange?.(n);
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
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
        </div>

        <div className="flex items-center justify-between gap-2 border-b border-dashed border-border py-2">
          <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Serves</span>
          <div className="flex items-center gap-1">
            {[-1, 1].map((d) => (
              <React.Fragment key={d}>
                {d === 1 && <span className="w-6 text-center font-serif text-lg leading-none tabular-nums text-foreground">{servings}</span>}
                <motion.button
                  type="button"
                  aria-label={d < 0 ? "Fewer servings" : "More servings"}
                  disabled={d < 0 ? servings <= 1 : servings >= 12}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => bump(d)}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
                >
                  {d < 0 ? (
                    <MinusIcon className="h-3.5 w-3.5" />
                  ) : (
                    <PlusIcon className="h-3.5 w-3.5" />
                  )}
                </motion.button>
              </React.Fragment>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-dashed divide-border">
          {items.map((it) => (
            <li key={it.name} className="flex items-baseline justify-between gap-2 py-2.5">
              <span className="min-w-0 truncate font-serif text-base text-foreground">{it.name}</span>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                {fmt((it.amount * servings) / baseServings)}
                {it.unit ? ` ${it.unit}` : ""}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
Ingredients.displayName = "Ingredients";

export { Ingredients };
export default Ingredients;
