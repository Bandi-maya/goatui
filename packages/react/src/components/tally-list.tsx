"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export interface TallyEntry {
  id: string | number;
  label: string;
  count?: number;
}

export interface TallyListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  entries?: TallyEntry[];
  title?: string;
  subtitle?: string;
  onChange?: (counts: Record<string, number>) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ENTRIES: TallyEntry[] = [
  { id: "a", label: "Coffee", count: 2 },
  { id: "b", label: "Water", count: 5 },
  { id: "c", label: "Walks", count: 1 },
];

const TallyList = React.forwardRef<HTMLDivElement, TallyListProps>(
  ({ className, entries = DEFAULT_ENTRIES, title = "Today", subtitle = "Tap to count", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [counts, setCounts] = React.useState<Record<string, number>>(() =>
      Object.fromEntries(entries.map((e) => [String(e.id), e.count ?? 0]))
    );
    const [history, setHistory] = React.useState<string[]>([]);

    const commit = (next: Record<string, number>) => {
      setCounts(next);
      onChange?.(next);
    };

    const add = (id: string) => {
      setHistory((h) => [...h, id]);
      commit({ ...counts, [id]: counts[id] + 1 });
    };

    const undo = () => {
      const last = history[history.length - 1];
      if (!last) return;
      setHistory((h) => h.slice(0, -1));
      commit({ ...counts, [last]: Math.max(0, counts[last] - 1) });
    };

    const total = Object.values(counts).reduce((a, n) => a + n, 0);

    return (
      <div
        ref={ref}
        className={cn(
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
          <button
            type="button"
            onClick={undo}
            disabled={history.length === 0}
            className="shrink-0 text-[10px] uppercase tracking-[0.14em] text-muted-foreground underline-offset-4 outline-none transition-colors duration-150 hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30 disabled:no-underline"
          >
            Undo
          </button>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {entries.map((e) => {
            const id = String(e.id);
            return (
              <li key={id}>
                <motion.button
                  type="button"
                  aria-label={`Add one ${e.label}`}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => add(id)}
                  className="flex w-full items-baseline justify-between gap-2 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="min-w-0 truncate text-sm text-foreground">{e.label}</span>
                  <motion.span
                    key={counts[id]}
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className="shrink-0 font-serif text-2xl leading-none tabular-nums text-foreground"
                  >
                    {counts[id]}
                  </motion.span>
                </motion.button>
              </li>
            );
          })}
        </ul>

        <p className="mt-1 border-t border-border pt-2 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
          {total} in total
        </p>
      </div>
    );
  }
);
TallyList.displayName = "TallyList";

export { TallyList };
export default TallyList;
