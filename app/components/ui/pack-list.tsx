"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface PackItem {
  id: string;
  label: string;
}
export interface PackDay {
  label: string;
  items: PackItem[];
}

export interface PackListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  days?: PackDay[];
  title?: string;
  subtitle?: string;
  onChange?: (packed: string[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_DAYS: PackDay[] = [
  {
    label: "Day 1",
    items: [
      { id: "a1", label: "Passport" },
      { id: "a2", label: "Charger" },
      { id: "a3", label: "Rain shell" },
    ],
  },
  {
    label: "Day 2",
    items: [
      { id: "b1", label: "Trail shoes" },
      { id: "b2", label: "Water bottle" },
    ],
  },
  {
    label: "Day 3",
    items: [
      { id: "c1", label: "Swimwear" },
      { id: "c2", label: "Sunscreen" },
    ],
  },
];

const PackList = React.forwardRef<HTMLDivElement, PackListProps>(
  ({ className, days = DEFAULT_DAYS, title = "Packing", subtitle = "Trip", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [packed, setPacked] = React.useState<string[]>([]);
    const total = days.reduce((n, d) => n + d.items.length, 0);

    const toggle = (id: string) => {
      const next = packed.includes(id) ? packed.filter((p) => p !== id) : [...packed, id];
      setPacked(next);
      onChange?.(next);
    };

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
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
            {packed.length} / {total}
          </span>
        </div>

        {days.map((d) => (
          <section key={d.label} className="mt-3">
            <h4 className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{d.label}</h4>
            <ul className="mt-1 divide-y divide-dashed divide-border border-t border-border">
              {d.items.map((it) => {
                const on = packed.includes(it.id);
                return (
                  <li key={it.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => toggle(it.id)}
                      className="flex w-full items-center gap-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <motion.span
                        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                        transition={{ duration: 0.15, ease: EASE_OUT }}
                        className={clsx(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150",
                          on ? "border-foreground bg-foreground text-background" : "border-border text-transparent"
                        )}
                      >
                        <HugeiconsIcon icon={Tick01Icon} size={12} />
                      </motion.span>
                      <span
                        className={clsx(
                          "min-w-0 flex-1 truncate font-serif text-base transition-colors duration-150",
                          on ? "text-muted-foreground line-through" : "text-foreground"
                        )}
                      >
                        {it.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    );
  }
);
PackList.displayName = "PackList";

export { PackList };
export default PackList;
