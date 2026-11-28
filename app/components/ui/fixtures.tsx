"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface Fixture {
  id: string | number;
  date: string;
  home: string;
  away: string;
  /** "2-1" for a result, a kick-off time for an upcoming match */
  detail: string;
  played?: boolean;
}

export interface FixturesProps extends React.HTMLAttributes<HTMLDivElement> {
  fixtures?: Fixture[];
  title?: string;
  subtitle?: string;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_FIXTURES: Fixture[] = [
  { id: 1, date: "Sat 21", home: "Reds", away: "Owls", detail: "2-1", played: true },
  { id: 2, date: "Wed 25", home: "Hawks", away: "Reds", detail: "0-0", played: true },
  { id: 3, date: "Sat 28", home: "Reds", away: "Foxes", detail: "15:00" },
  { id: 4, date: "Sat 5", home: "Lions", away: "Reds", detail: "17:30" },
];

const TABS = [
  { key: "next", label: "Upcoming" },
  { key: "done", label: "Results" },
] as const;

const Fixtures = React.forwardRef<HTMLDivElement, FixturesProps>(
  ({ className, fixtures = DEFAULT_FIXTURES, title = "Reds", subtitle = "Season fixtures", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [tab, setTab] = React.useState<"next" | "done">("next");
    const shown = fixtures.filter((f) => (tab === "done" ? f.played : !f.played));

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

        <div role="tablist" className="mt-2 flex gap-4 border-b border-border">
          {TABS.map((t) => {
            const on = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setTab(t.key)}
                className={clsx(
                  "relative -mb-px pb-2 text-[10px] uppercase tracking-[0.14em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                  on ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {t.label}
                {on && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground" />}
              </button>
            );
          })}
        </div>

        <motion.ul
          key={tab}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="divide-y divide-dashed divide-border"
        >
          {shown.map((f) => (
            <li key={f.id} className="py-2.5">
              <span className="block text-[10px] uppercase tracking-[0.12em] tabular-nums text-muted-foreground">{f.date}</span>
              <span className="mt-0.5 flex items-baseline justify-between gap-2">
                <span className="min-w-0 truncate font-serif text-base text-foreground">
                  {f.home}
                  <span className="mx-1 text-xs italic text-muted-foreground">v</span>
                  {f.away}
                </span>
                <span className={clsx("shrink-0 text-sm tabular-nums", f.played ? "text-primary" : "text-foreground")}>{f.detail}</span>
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    );
  }
);
Fixtures.displayName = "Fixtures";

export { Fixtures };
export default Fixtures;
