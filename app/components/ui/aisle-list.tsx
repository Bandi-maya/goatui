"use client";

import * as React from "react";
import { clsx } from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface AisleItem {
  id: string;
  label: string;
}
export interface Aisle {
  name: string;
  items: AisleItem[];
}

export interface AisleListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  aisles?: Aisle[];
  title?: string;
  subtitle?: string;
  onChange?: (done: string[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_AISLES: Aisle[] = [
  {
    name: "Produce",
    items: [
      { id: "p1", label: "Lemons" },
      { id: "p2", label: "Spinach" },
    ],
  },
  {
    name: "Dairy",
    items: [
      { id: "d1", label: "Butter" },
      { id: "d2", label: "Yoghurt" },
    ],
  },
  {
    name: "Pantry",
    items: [
      { id: "g1", label: "Lentils" },
      { id: "g2", label: "Rice" },
    ],
  },
];

const AisleList = React.forwardRef<HTMLDivElement, AisleListProps>(
  ({ className, aisles = DEFAULT_AISLES, title = "Shop", subtitle = "By aisle", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [done, setDone] = React.useState<string[]>(["p1"]);
    const [hide, setHide] = React.useState(false);
    const total = aisles.reduce((n, a) => n + a.items.length, 0);

    const toggle = (id: string) => {
      const next = done.includes(id) ? done.filter((d) => d !== id) : [...done, id];
      setDone(next);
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
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">{total - done.length} left</p>
          </div>
          <button
            type="button"
            aria-pressed={hide}
            onClick={() => setHide(!hide)}
            className={clsx(
              "h-7 w-16 shrink-0 rounded-md border text-[10px] uppercase tracking-[0.12em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
              hide ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {hide ? "Show" : "Hide"}
          </button>
        </div>

        {aisles.map((a) => {
          const rows = hide ? a.items.filter((i) => !done.includes(i.id)) : a.items;
          if (rows.length === 0) return null;
          return (
            <section key={a.name} className="mt-3">
              <h4 className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{a.name}</h4>
              <ul className="mt-1 divide-y divide-dashed divide-border border-t border-border">
                <AnimatePresence initial={false}>
                  {rows.map((it) => {
                    const on = done.includes(it.id);
                    return (
                      <motion.li
                        key={it.id}
                        layout={!reduceMotion}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                      >
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={on}
                          onClick={() => toggle(it.id)}
                          className="flex w-full items-center gap-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span
                            className={clsx(
                              "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150",
                              on ? "border-foreground bg-foreground text-background" : "border-border text-transparent"
                            )}
                          >
                            <HugeiconsIcon icon={Tick01Icon} size={12} />
                          </span>
                          <span className={clsx("min-w-0 flex-1 truncate font-serif text-base transition-colors duration-150", on ? "text-muted-foreground line-through" : "text-foreground")}>
                            {it.label}
                          </span>
                        </button>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            </section>
          );
        })}
      </div>
    );
  }
);
AisleList.displayName = "AisleList";

export { AisleList };
export default AisleList;
