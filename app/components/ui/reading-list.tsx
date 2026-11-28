"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface ReadingItem {
  id: string | number;
  title: string;
  author: string;
  progress?: number; // 0-100
  done?: boolean;
}

export interface ReadingListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: ReadingItem[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ITEMS: ReadingItem[] = [
  { id: 1, title: "Quiet Rooms", author: "Ana Voss", progress: 62 },
  { id: 2, title: "The Long Table", author: "Iko Dane", progress: 20 },
  { id: 3, title: "Salt Atlas", author: "Rue Marsh", progress: 0 },
  { id: 4, title: "Plain Type", author: "Jo Kell", done: true },
];

const FILTERS = ["To read", "Done"] as const;

const ReadingList = React.forwardRef<HTMLDivElement, ReadingListProps>(
  ({ className, items = DEFAULT_ITEMS, title = "Reading", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("To read");
    const [done, setDone] = React.useState<Set<string | number>>(
      () => new Set(items.filter((i) => i.done).map((i) => i.id))
    );

    const toggle = (id: string | number) =>
      setDone((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });

    const rows = items.filter((i) => (filter === "Done" ? done.has(i.id) : !done.has(i.id)));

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
            {done.size} of {items.length} read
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
            {rows.map((b) => {
              const on = done.has(b.id);
              const pct = Math.max(0, Math.min(100, b.progress ?? 0));
              return (
                <motion.li
                  key={b.id}
                  layout={reduceMotion ? false : "position"}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="flex items-center gap-3 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-sm sm:text-lg leading-tight text-foreground">{b.title}</p>
                    <p className="truncate text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                      {b.author}
                    </p>
                    {!on && (
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="h-[2px] flex-1 bg-border" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                          <div className="h-full bg-foreground" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="font-serif text-[11px] italic tabular-nums text-muted-foreground">{pct}%</span>
                      </div>
                    )}
                  </div>
                  <motion.button
                    type="button"
                    whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                    onClick={() => toggle(b.id)}
                    aria-pressed={on}
                    aria-label={on ? `Move ${b.title} back to reading` : `Mark ${b.title} as read`}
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
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    );
  }
);
ReadingList.displayName = "ReadingList";

export { ReadingList };
export default ReadingList;
