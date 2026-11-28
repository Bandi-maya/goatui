"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { BellIcon } from "@hugeicons/core-free-icons";

export interface Birthday {
  id: string | number;
  name: string;
  month: string; // "Dec"
  day: number;
  inDays: number;
  turning?: number;
  remind?: boolean;
}

export interface BirthdayListProps extends React.HTMLAttributes<HTMLDivElement> {
  birthdays?: Birthday[];
  title?: string;
}

const DEFAULT_BIRTHDAYS: Birthday[] = [
  { id: 1, name: "Ana", month: "Dec", day: 2, inDays: 4, turning: 31, remind: true },
  { id: 2, name: "Dev", month: "Dec", day: 9, inDays: 11, turning: 28 },
  { id: 3, name: "Mira", month: "Dec", day: 21, inDays: 23, turning: 35 },
  { id: 4, name: "Leo", month: "Jan", day: 3, inDays: 36, turning: 9 },
];

const BirthdayList = React.forwardRef<HTMLDivElement, BirthdayListProps>(
  ({ className, birthdays = DEFAULT_BIRTHDAYS, title = "Birthdays", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [on, setOn] = React.useState<Set<string | number>>(
      () => new Set(birthdays.filter((b) => b.remind).map((b) => b.id))
    );

    const toggle = (id: string | number) =>
      setOn((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });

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
            {on.size} {on.size === 1 ? "reminder" : "reminders"}
          </p>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {birthdays.map((b) => {
            const set = on.has(b.id);
            return (
              <li key={b.id} className="flex items-center gap-3 py-2.5">
                <div className="w-9 shrink-0 text-center">
                  <p className="font-serif text-xl sm:text-2xl leading-none tabular-nums text-foreground">{b.day}</p>
                  <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">{b.month}</p>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs sm:text-sm font-semibold leading-snug text-foreground">{b.name}</p>
                  <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">
                    {b.inDays <= 7 ? <span className="text-primary">{b.inDays} days</span> : `${b.inDays} days`}
                    {b.turning ? ` \u00b7 ${b.turning}` : ""}
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  onClick={() => toggle(b.id)}
                  aria-pressed={set}
                  aria-label={set ? `Turn off reminder for ${b.name}` : `Remind me about ${b.name}`}
                  className={clsx(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    set
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  )}
                >
                  <HugeiconsIcon icon={BellIcon} size={14} strokeWidth={2} />
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
BirthdayList.displayName = "BirthdayList";

export { BirthdayList };
export default BirthdayList;
