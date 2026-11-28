"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface DueItem {
  id: string | number;
  name: string;
  amount: number;
  /** days from today; negative is overdue */
  days: number;
  paid?: boolean;
}

export interface DueListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: DueItem[];
  title?: string;
  currency?: string;
  onChange?: (items: DueItem[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ITEMS: DueItem[] = [
  { id: 1, name: "Rent", amount: 1200, days: -2 },
  { id: 2, name: "Electricity", amount: 86, days: 3 },
  { id: 3, name: "Internet", amount: 40, days: 6 },
  { id: 4, name: "Insurance", amount: 210, days: 19 },
];

function when(d: number) {
  if (d < 0) return `${-d}d late`;
  if (d === 0) return "Today";
  return `In ${d}d`;
}

const DueList = React.forwardRef<HTMLDivElement, DueListProps>(
  ({ className, items = DEFAULT_ITEMS, title = "Bills", currency = "$", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(items);

    const toggle = (id: DueItem["id"]) => {
      const next = list.map((i) => (i.id === id ? { ...i, paid: !i.paid } : i));
      setList(next);
      onChange?.(next);
    };

    const open = list.filter((i) => !i.paid);
    const owed = open.reduce((a, i) => a + i.amount, 0);
    const fmt = (n: number) => `${currency}${n.toLocaleString("en-US")}`;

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
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{open.length} open</p>
          </div>
          <span className="font-serif text-lg sm:text-xl leading-none tabular-nums text-foreground">{fmt(owed)}</span>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {list.map((i) => (
            <li key={i.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={!!i.paid}
                onClick={() => toggle(i.id)}
                className="flex w-full items-center gap-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  className={clsx(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150",
                    i.paid ? "border-foreground bg-foreground text-background" : "border-border text-transparent"
                  )}
                >
                  {i.paid && <HugeiconsIcon icon={Tick01Icon} size={12} strokeWidth={2.5} />}
                </span>
                <span className="min-w-0 flex-1">
                  <motion.span
                    animate={{ opacity: i.paid ? 0.45 : 1 }}
                    transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: EASE_OUT }}
                    className={clsx("block truncate text-sm text-foreground", i.paid && "line-through")}
                  >
                    {i.name}
                  </motion.span>
                  <span
                    className={clsx(
                      "block text-[10px] uppercase tracking-[0.12em]",
                      !i.paid && i.days < 0 ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    {i.paid ? "Paid" : when(i.days)}
                  </span>
                </span>
                <span className={clsx("shrink-0 text-sm tabular-nums text-foreground", i.paid && "opacity-45")}>{fmt(i.amount)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
DueList.displayName = "DueList";

export { DueList };
export default DueList;
