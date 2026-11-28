"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface ExpiryItem {
  id: string | number;
  name: string;
  /** days until it goes off */
  days: number;
}

export interface ExpiryListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: ExpiryItem[];
  title?: string;
  subtitle?: string;
  /** days that fill the bar completely */
  span?: number;
  onChange?: (items: ExpiryItem[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ITEMS: ExpiryItem[] = [
  { id: 1, name: "Milk", days: 1 },
  { id: 2, name: "Spinach", days: 3 },
  { id: 3, name: "Yoghurt", days: 6 },
  { id: 4, name: "Cheddar", days: 14 },
];

const ExpiryList = React.forwardRef<HTMLDivElement, ExpiryListProps>(
  ({ className, items = DEFAULT_ITEMS, title = "Fridge", subtitle = "Use first", span = 14, onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(items);
    const sorted = [...list].sort((a, b) => a.days - b.days);

    const used = (id: ExpiryItem["id"]) => {
      const next = list.filter((i) => i.id !== id);
      setList(next);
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
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">{list.length} items</span>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          <AnimatePresence initial={false}>
            {sorted.map((i) => {
              const urgent = i.days <= 2;
              return (
                <motion.li
                  key={i.id}
                  layout={!reduceMotion}
                  initial={false}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center gap-3 py-2.5">
                    <button
                      type="button"
                      aria-label={`Mark ${i.name} used`}
                      onClick={() => used(i.id)}
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-border text-transparent outline-none transition-colors duration-150 hover:border-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <HugeiconsIcon icon={Tick01Icon} size={12} strokeWidth={2.5} />
                    </button>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="min-w-0 truncate text-sm text-foreground">{i.name}</span>
                        <span className={clsx("shrink-0 text-[10px] uppercase tracking-[0.12em] tabular-nums", urgent ? "text-primary" : "text-muted-foreground")}>
                          {i.days === 1 ? "1 day" : `${i.days} days`}
                        </span>
                      </span>
                      <span className="mt-1.5 block h-0.5 w-full bg-border">
                        <span
                          className={clsx("block h-full", urgent ? "bg-primary" : "bg-foreground")}
                          style={{ width: `${Math.min(100, (i.days / span) * 100)}%` }}
                        />
                      </span>
                    </span>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    );
  }
);
ExpiryList.displayName = "ExpiryList";

export { ExpiryList };
export default ExpiryList;
