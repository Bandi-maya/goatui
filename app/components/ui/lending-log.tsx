"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface LoanItem {
  id: string | number;
  item: string;
  person: string;
  days: number;
  returned?: boolean;
}

export interface LendingLogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  loans?: LoanItem[];
  title?: string;
  subtitle?: string;
  onChange?: (loans: LoanItem[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_LOANS: LoanItem[] = [
  { id: 1, item: "Drill", person: "Ben", days: 12 },
  { id: 2, item: "Ladder", person: "Asha", days: 5 },
  { id: 3, item: "Tent", person: "Dev", days: 2 },
  { id: 4, item: "Novel", person: "Chloe", days: 30, returned: true },
];

const LendingLog = React.forwardRef<HTMLDivElement, LendingLogProps>(
  ({ className, loans = DEFAULT_LOANS, title = "Lent out", subtitle = "Garage and shelf", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(loans);
    const [tab, setTab] = React.useState<"out" | "back">("out");

    const flip = (id: LoanItem["id"]) => {
      const next = list.map((l) => (l.id === id ? { ...l, returned: !l.returned } : l));
      setList(next);
      onChange?.(next);
    };

    const out = list.filter((l) => !l.returned);
    const back = list.filter((l) => l.returned);
    const shown = tab === "out" ? out : back;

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
          {[
            { key: "out" as const, label: `Out ${out.length}` },
            { key: "back" as const, label: `Home ${back.length}` },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              className={clsx(
                "relative -mb-px pb-2 text-[10px] uppercase tracking-[0.14em] tabular-nums outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                tab === t.key ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {t.label}
              {tab === t.key && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground" />}
            </button>
          ))}
        </div>

        <ul className="divide-y divide-dashed divide-border">
          <AnimatePresence initial={false}>
            {shown.map((l) => (
              <motion.li
                key={l.id}
                layout={!reduceMotion}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-2 py-2.5">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-serif text-base text-foreground">{l.item}</span>
                    <span className={clsx("block truncate text-[10px] uppercase tracking-[0.12em]", !l.returned && l.days >= 10 ? "text-primary" : "text-muted-foreground")}>
                      {l.person} · {l.days}d
                    </span>
                  </span>
                  <motion.button
                    type="button"
                    aria-label={l.returned ? `Lend ${l.item} again` : `${l.item} returned`}
                    whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    onClick={() => flip(l.id)}
                    className="h-7 w-16 shrink-0 rounded-md border border-border text-[10px] uppercase tracking-[0.12em] text-muted-foreground outline-none transition-colors duration-150 hover:border-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {l.returned ? "Lend" : "Return"}
                  </motion.button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    );
  }
);
LendingLog.displayName = "LendingLog";

export { LendingLog };
export default LendingLog;
