"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface ShowItem {
  id: string | number;
  title: string;
  minutes: number;
  done?: boolean;
}

export interface RunOfShowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: ShowItem[];
  /** Start of the first item, "HH:MM" 24h. */
  start?: string;
  title?: string;
  onChange?: (doneIds: Array<string | number>) => void;
}

const DEFAULT_ITEMS: ShowItem[] = [
  { id: 1, title: "Check-in", minutes: 5, done: true },
  { id: 2, title: "Roadmap", minutes: 15 },
  { id: 3, title: "Demo", minutes: 20 },
  { id: 4, title: "Questions", minutes: 10 },
];

const fmt = (total: number) => {
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

const RunOfShow = React.forwardRef<HTMLDivElement, RunOfShowProps>(
  ({ className, items = DEFAULT_ITEMS, start = "10:00", title = "Agenda", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [done, setDone] = React.useState<Set<string | number>>(
      () => new Set(items.filter((i) => i.done).map((i) => i.id))
    );

    const toggle = (id: string | number) =>
      setDone((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        onChange?.(Array.from(next));
        return next;
      });

    const [sh, sm] = start.split(":").map(Number);
    let cursor = (sh || 0) * 60 + (sm || 0);
    const rows = items.map((it) => {
      const at = cursor;
      cursor += it.minutes;
      return { ...it, at };
    });
    const left = items.filter((i) => !done.has(i.id)).reduce((a, i) => a + i.minutes, 0);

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
            {left > 0 ? `${left} min left` : "Finished"}
          </p>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {rows.map((r) => {
            const on = done.has(r.id);
            return (
              <li key={r.id} className="flex items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-3">
                  <span className={clsx("block sm:w-11 shrink-0 font-serif text-sm sm:text-lg leading-tight tabular-nums transition-colors duration-150", on ? "text-muted-foreground" : "text-muted-foreground sm:text-foreground")}>
                    {fmt(r.at)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={clsx("text-xs sm:text-sm font-semibold leading-snug transition-colors duration-150", on ? "text-muted-foreground line-through decoration-1" : "text-foreground")}>
                      {r.title}
                    </p>
                    <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">{r.minutes} min</p>
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  onClick={() => toggle(r.id)}
                  aria-pressed={on}
                  aria-label={on ? `Reopen ${r.title}` : `Mark ${r.title} as done`}
                  className={clsx(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    on
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  )}
                >
                  <HugeiconsIcon icon={Tick01Icon} size={14} strokeWidth={2} />
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
RunOfShow.displayName = "RunOfShow";

export { RunOfShow };
export default RunOfShow;
