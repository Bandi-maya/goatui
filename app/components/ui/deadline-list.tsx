"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";

export interface DeadlineItem {
  id: string | number;
  name: string;
  /** days left; 0 is today */
  days: number;
}

export interface DeadlineListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: DeadlineItem[];
  title?: string;
  subtitle?: string;
  onChange?: (items: DeadlineItem[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ITEMS: DeadlineItem[] = [
  { id: 1, name: "Tax return", days: 0 },
  { id: 2, name: "Visa form", days: 4 },
  { id: 3, name: "Report", days: 9 },
  { id: 4, name: "Lease", days: 21 },
];

const DeadlineList = React.forwardRef<HTMLDivElement, DeadlineListProps>(
  ({ className, items = DEFAULT_ITEMS, title = "Deadlines", subtitle = "Nudge a date", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(items);

    const shift = (id: DeadlineItem["id"], by: number) => {
      const next = list.map((i) => (i.id === id ? { ...i, days: Math.max(0, i.days + by) } : i));
      setList(next);
      onChange?.(next);
    };

    const sorted = [...list].sort((a, b) => a.days - b.days);

    const stepper = (i: DeadlineItem, by: number, label: string, icon: typeof Add01Icon) => (
      <motion.button
        type="button"
        aria-label={`${label} ${i.name}`}
        disabled={by < 0 && i.days === 0}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        transition={{ duration: 0.15, ease: EASE_OUT }}
        onClick={() => shift(i.id, by)}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
      >
        <HugeiconsIcon icon={icon} size={14} />
      </motion.button>
    );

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
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {sorted.map((i) => (
            <motion.li key={i.id} layout={!reduceMotion} transition={{ duration: 0.2, ease: EASE_OUT }} className="flex items-center gap-2 py-2.5">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-foreground">{i.name}</span>
                <span className={clsx("block text-[10px] uppercase tracking-[0.12em] tabular-nums", i.days <= 1 ? "text-primary" : "text-muted-foreground")}>
                  {i.days === 0 ? "Today" : i.days === 1 ? "Tomorrow" : `${i.days} days`}
                </span>
              </span>
              {stepper(i, -1, "Earlier", MinusSignIcon)}
              {stepper(i, 1, "Later", Add01Icon)}
            </motion.li>
          ))}
        </ul>
      </div>
    );
  }
);
DeadlineList.displayName = "DeadlineList";

export { DeadlineList };
export default DeadlineList;
