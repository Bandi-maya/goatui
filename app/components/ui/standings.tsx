"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface StandingsRow {
  id: string | number;
  name: string;
  points: number;
  wins: number;
}

export interface StandingsProps extends React.HTMLAttributes<HTMLDivElement> {
  rows?: StandingsRow[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ROWS: StandingsRow[] = [
  { id: 1, name: "Harbor", points: 41, wins: 11 },
  { id: 2, name: "Kestrel", points: 38, wins: 12 },
  { id: 3, name: "Larch", points: 35, wins: 9 },
  { id: 4, name: "Moss", points: 29, wins: 10 },
  { id: 5, name: "Tern", points: 22, wins: 6 },
];

type SortKey = "points" | "wins";
const KEYS: Array<{ key: SortKey; label: string }> = [
  { key: "points", label: "Points" },
  { key: "wins", label: "Wins" },
];

const Standings = React.forwardRef<HTMLDivElement, StandingsProps>(
  ({ className, rows = DEFAULT_ROWS, title = "Standings", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [sort, setSort] = React.useState<SortKey>("points");

    const sorted = React.useMemo(
      () => [...rows].sort((a, b) => b[sort] - a[sort] || a.name.localeCompare(b.name)),
      [rows, sort]
    );
    const max = Math.max(1, ...rows.map((r) => r[sort]));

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
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic text-muted-foreground">Round 14</p>
        </div>

        <div className="mt-2.5 grid grid-cols-2 overflow-hidden rounded-md border border-border" role="tablist" aria-label="Sort by">
          {KEYS.map((k, i) => {
            const active = k.key === sort;
            return (
              <button
                key={k.key}
                role="tab"
                aria-selected={active}
                onClick={() => setSort(k.key)}
                className={clsx(
                  "px-2 py-1.5 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  i > 0 && "border-l border-border",
                  active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {k.label}
              </button>
            );
          })}
        </div>

        <ol className="mt-1">
          {sorted.map((r, i) => (
            <motion.li
              key={r.id}
              layout={reduceMotion ? false : "position"}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="flex items-center gap-3 border-b border-dashed border-border py-2.5 last:border-b-0"
            >
              <span className={clsx("w-5 shrink-0 font-serif text-xl sm:text-2xl leading-none tabular-nums", i === 0 ? "text-primary" : "text-foreground")}>
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs sm:text-sm font-semibold leading-snug text-foreground">{r.name}</p>
                <div className="mt-1.5 h-[2px] w-full bg-border" aria-hidden>
                  <motion.div
                    className="h-full bg-foreground"
                    initial={false}
                    animate={{ width: `${(r[sort] / max) * 100}%` }}
                    transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
                  />
                </div>
              </div>
              <span className="w-7 shrink-0 text-right font-serif text-base sm:text-lg tabular-nums text-foreground">{r[sort]}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    );
  }
);
Standings.displayName = "Standings";

export { Standings };
export default Standings;
