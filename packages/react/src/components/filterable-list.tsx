"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface FilterableItem {
  id: string | number;
  name: string;
  category: string;
  meta?: string;
}

export interface FilterableListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: FilterableItem[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, small travel.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const ITEM = { duration: 0.15, ease: EASE_OUT };

function defaultItems(): FilterableItem[] {
  return [
    { id: 1, name: "Pricing", category: "Tables", meta: "98" },
    { id: 2, name: "Sticky", category: "Tables", meta: "94" },
    { id: 3, name: "RangeCal", category: "Calendars", meta: "91" },
    { id: 4, name: "WeekCal", category: "Calendars", meta: "89" },
    { id: 5, name: "Checklist", category: "Lists", meta: "87" },
    { id: 6, name: "Ranked", category: "Lists", meta: "85" },
    { id: 7, name: "Gantt", category: "Timelines", meta: "83" },
    { id: 8, name: "Stepped", category: "Timelines", meta: "81" },
  ];
}

const FilterableList = React.forwardRef<HTMLDivElement, FilterableListProps>(
  ({ className, items = defaultItems(), title = "Components", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const categories = React.useMemo(
      () => ["All", ...Array.from(new Set(items.map((i) => i.category)))],
      [items]
    );
    const [filter, setFilter] = React.useState("All");
    const shown = filter === "All" ? items : items.filter((i) => i.category === filter);

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="mb-2 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
        {/* Filter chips: wrap evenly, never overflow */}
        <div className="mb-2.5 flex flex-wrap gap-1">
          {categories.map((cat) => {
            const active = cat === filter;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={active}
                className={cn(
                  "rounded-full px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <motion.ul layout={!reduceMotion} className="space-y-1">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((item) => (
              <motion.li
                key={item.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={ITEM}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted/60"
              >
                <span className="min-w-0 flex-1 truncate text-xs sm:text-sm font-semibold text-foreground">
                  {item.name}
                </span>
                <span className="hidden shrink-0 rounded bg-muted px-1.5 py-px text-[10px] font-medium text-muted-foreground sm:inline">
                  {item.category}
                </span>
                {item.meta && (
                  <span className="w-6 shrink-0 text-right text-[11px] sm:text-xs font-bold text-foreground tabular-nums">
                    {item.meta}
                  </span>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {shown.length === 0 && (
          <p className="py-3 text-center text-xs sm:text-sm text-muted-foreground">Nothing in this category.</p>
        )}
      </div>
    );
  }
);
FilterableList.displayName = "FilterableList";

export { FilterableList };
export default FilterableList;
