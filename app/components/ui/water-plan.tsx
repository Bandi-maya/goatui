"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface PlantItem {
  id: string | number;
  name: string;
  /** water every N days */
  every: number;
  /** days since last watered */
  since: number;
}

export interface WaterPlanProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  plants?: PlantItem[];
  title?: string;
  subtitle?: string;
  onChange?: (plants: PlantItem[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_PLANTS: PlantItem[] = [
  { id: 1, name: "Fern", every: 3, since: 4 },
  { id: 2, name: "Basil", every: 2, since: 1 },
  { id: 3, name: "Cactus", every: 14, since: 6 },
  { id: 4, name: "Monstera", every: 7, since: 7 },
];

const WaterPlan = React.forwardRef<HTMLDivElement, WaterPlanProps>(
  ({ className, plants = DEFAULT_PLANTS, title = "Plants", subtitle = "Watering", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(plants);

    const water = (id: PlantItem["id"]) => {
      const next = list.map((p) => (p.id === id ? { ...p, since: 0 } : p));
      setList(next);
      onChange?.(next);
    };

    const thirsty = list.filter((p) => p.since >= p.every).length;

    return (
      <div
        ref={ref}
        className={clsx(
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
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">{thirsty} due</span>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {list.map((p) => {
            const due = p.since >= p.every;
            const left = p.every - p.since;
            return (
              <li key={p.id} className="py-2.5">
                <div className="flex items-center gap-2">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-foreground">{p.name}</span>
                    <span className={clsx("block text-[10px] uppercase tracking-[0.12em]", due ? "text-primary" : "text-muted-foreground")}>
                      {due ? "Due now" : `In ${left}d`}
                    </span>
                  </span>
                  <motion.button
                    type="button"
                    aria-label={`Water ${p.name}`}
                    whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    onClick={() => water(p.id)}
                    className={clsx(
                      "h-7 w-16 shrink-0 rounded-md border text-[10px] uppercase tracking-[0.12em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                      due ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Water
                  </motion.button>
                </div>
                <span className="mt-1.5 block h-0.5 w-full bg-border">
                  <span
                    className={clsx("block h-full transition-[width] duration-200 ease-out", due ? "bg-primary" : "bg-foreground")}
                    style={{ width: `${Math.min(100, (p.since / p.every) * 100)}%` }}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
WaterPlan.displayName = "WaterPlan";

export { WaterPlan };
export default WaterPlan;
