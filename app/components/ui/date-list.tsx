"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { BellIcon } from "@hugeicons/core-free-icons";

export type DateKind = "holiday" | "birthday";

export interface DateItem {
  id: string;
  title: string;
  kind: DateKind;
  inDays: number; // days from today
}

export interface DateListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: DateItem[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };

const DEFAULT_ITEMS: DateItem[] = [
  { id: "a", title: "Maya bday", kind: "birthday", inDays: 2 },
  { id: "b", title: "Solstice", kind: "holiday", inDays: 23 },
  { id: "c", title: "Christmas", kind: "holiday", inDays: 27 },
  { id: "d", title: "Arun bday", kind: "birthday", inDays: 12 },
  { id: "e", title: "New Year", kind: "holiday", inDays: 34 },
];

const FILTERS: { id: "all" | DateKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "holiday", label: "Holiday" },
  { id: "birthday", label: "Birthday" },
];

const DateList = React.forwardRef<HTMLDivElement, DateListProps>(
  ({ className, items = DEFAULT_ITEMS, title = "Coming up", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [filter, setFilter] = React.useState<"all" | DateKind>("all");
    const [on, setOn] = React.useState<Set<string>>(() => new Set([items[0]?.id]));
    const today = React.useMemo(() => {
      const t = new Date();
      t.setHours(0, 0, 0, 0);
      return t;
    }, []);

    const rows = items
      .filter((i) => filter === "all" || i.kind === filter)
      .sort((a, b) => a.inDays - b.inDays)
      .map((i) => {
        const d = new Date(today);
        d.setDate(d.getDate() + i.inDays);
        return { ...i, month: d.toLocaleDateString("en-US", { month: "short" }), day: d.getDate() };
      });
    const tap = reduceMotion ? undefined : TAP;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>

        <div role="tablist" aria-label="Filter" className="mt-2 flex gap-1">
          {FILTERS.map((f) => {
            const sel = filter === f.id;
            return (
              <motion.button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={sel}
                whileTap={tap}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                onClick={() => setFilter(f.id)}
                className={clsx(
                  "whitespace-nowrap rounded-full border px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[11px] font-semibold outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                  sel ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted"
                )}
              >
                {f.label}
              </motion.button>
            );
          })}
        </div>

        <ul className="mt-2 divide-y divide-border">
          {rows.map((r) => {
            const bell = on.has(r.id);
            return (
              <li key={r.id} className="flex items-center gap-2 sm:gap-2.5 py-2">
                <div className="flex h-9 w-9 shrink-0 flex-col items-center justify-center rounded-md border border-border bg-muted/40 sm:h-10 sm:w-10">
                  <span className="text-[8px] sm:text-[9px] font-bold uppercase leading-none text-primary">{r.month}</span>
                  <span className="text-xs sm:text-sm font-bold leading-tight tabular-nums text-foreground">{r.day}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] sm:text-xs font-semibold text-foreground">{r.title}</p>
                  <p className="text-[10px] sm:text-[11px] text-muted-foreground">
                    {r.inDays === 0 ? "Today" : r.inDays === 1 ? "Tomorrow" : `In ${r.inDays} days`}
                  </p>
                </div>
                <motion.button
                  type="button"
                  aria-pressed={bell}
                  aria-label={`Remind me: ${r.title}`}
                  whileTap={tap}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() =>
                    setOn((prev) => {
                      const n = new Set(prev);
                      if (n.has(r.id)) n.delete(r.id);
                      else n.add(r.id);
                      return n;
                    })
                  }
                  className={clsx(
                    "flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full border outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                    bell ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted"
                  )}
                >
                  <HugeiconsIcon icon={BellIcon} size={13} />
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
DateList.displayName = "DateList";

export { DateList };
export default DateList;
