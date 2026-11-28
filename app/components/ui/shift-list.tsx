"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon, Add01Icon } from "@hugeicons/core-free-icons";

export interface Shift {
  id: string | number;
  weekday: string; // "Mon"
  day: string; // "12"
  role: string;
  hours: string; // "08-14"
  claimed?: boolean;
}

export interface ShiftListProps extends React.HTMLAttributes<HTMLDivElement> {
  shifts?: Shift[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_SHIFTS: Shift[] = [
  { id: 1, weekday: "Mon", day: "7", role: "Desk", hours: "08-14", claimed: true },
  { id: 2, weekday: "Tue", day: "8", role: "Kitchen", hours: "14-22" },
  { id: 3, weekday: "Wed", day: "9", role: "Desk", hours: "08-14" },
  { id: 4, weekday: "Fri", day: "11", role: "Bar", hours: "17-23", claimed: true },
  { id: 5, weekday: "Sat", day: "12", role: "Kitchen", hours: "10-18" },
];

const FILTERS = ["All", "Mine"] as const;

const ShiftList = React.forwardRef<HTMLDivElement, ShiftListProps>(
  ({ className, shifts = DEFAULT_SHIFTS, title = "Shifts", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("All");
    const [mine, setMine] = React.useState<Set<string | number>>(
      () => new Set(shifts.filter((s) => s.claimed).map((s) => s.id))
    );

    const toggle = (id: string | number) =>
      setMine((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });

    const rows = filter === "All" ? shifts : shifts.filter((s) => mine.has(s.id));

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
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">
            {mine.size} claimed
          </p>
        </div>

        <div className="mt-2.5 grid grid-cols-2 overflow-hidden rounded-md border border-border" role="tablist" aria-label="Filter">
          {FILTERS.map((f, i) => {
            const active = f === filter;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={clsx(
                  "px-2 py-1.5 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  i > 0 && "border-l border-border",
                  active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {f}
              </button>
            );
          })}
        </div>

        <ul className="mt-2 divide-y divide-dashed divide-border">
          <AnimatePresence initial={false}>
            {rows.map((s) => {
              const on = mine.has(s.id);
              return (
                <motion.li
                  key={s.id}
                  layout={reduceMotion ? false : "position"}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="flex items-center gap-3 py-2.5"
                >
                  <div className="w-9 shrink-0 text-center">
                    <p className="font-serif text-lg sm:text-xl leading-none tabular-nums text-foreground">{s.day}</p>
                    <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">{s.weekday}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs sm:text-sm font-semibold leading-snug text-foreground">{s.role}</p>
                    <p className="font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">{s.hours}</p>
                  </div>
                  <motion.button
                    type="button"
                    whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                    onClick={() => toggle(s.id)}
                    aria-pressed={on}
                    aria-label={on ? `Release ${s.role} on ${s.weekday} ${s.day}` : `Claim ${s.role} on ${s.weekday} ${s.day}`}
                    className={clsx(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border outline-none transition-colors duration-150",
                      "focus-visible:ring-2 focus-visible:ring-ring",
                      on
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                    )}
                  >
                    <HugeiconsIcon icon={on ? Tick01Icon : Add01Icon} size={14} strokeWidth={2} />
                  </motion.button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    );
  }
);
ShiftList.displayName = "ShiftList";

export { ShiftList };
export default ShiftList;
