"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface LedgerEntry {
  id: string | number;
  day: string; // group heading, e.g. "Sat, Nov 28"
  name: string;
  note?: string;
  amount: number; // negative = money out
}

export interface LedgerProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: LedgerEntry[];
  openingBalance?: number;
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ENTRIES: LedgerEntry[] = [
  { id: 1, day: "Sat, Nov 28", name: "Studio rent", note: "Transfer", amount: -820 },
  { id: 2, day: "Sat, Nov 28", name: "Acme", note: "Invoice paid", amount: 1280 },
  { id: 3, day: "Fri, Nov 27", name: "Cafe Lune", note: "Card", amount: -14.5 },
  { id: 4, day: "Fri, Nov 27", name: "Fonts", note: "Card", amount: -96 },
  { id: 5, day: "Thu, Nov 26", name: "Northwind", note: "Retainer", amount: 860 },
];

type Filter = "all" | "in" | "out";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "in", label: "In" },
  { id: "out", label: "Out" },
];

const fmt = (n: number) =>
  Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const signed = (n: number) => `${n < 0 ? "\u2212" : "+"}${fmt(n)}`;

const Ledger = React.forwardRef<HTMLDivElement, LedgerProps>(
  ({ className, entries = DEFAULT_ENTRIES, openingBalance = 2400, title = "Ledger", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [filter, setFilter] = React.useState<Filter>("all");

    // Entries are listed newest first, so the balance after each one is the opening
    // balance plus everything at or below it.
    const withBalance = React.useMemo(() => {
      let running = openingBalance;
      const out: (LedgerEntry & { balance: number })[] = [];
      for (let i = entries.length - 1; i >= 0; i--) {
        running += entries[i].amount;
        out.unshift({ ...entries[i], balance: running });
      }
      return out;
    }, [entries, openingBalance]);

    const visible = withBalance.filter((e) =>
      filter === "all" ? true : filter === "in" ? e.amount > 0 : e.amount < 0
    );
    const groups: { day: string; rows: typeof visible }[] = [];
    visible.forEach((e) => {
      const last = groups[groups.length - 1];
      if (last && last.day === e.day) last.rows.push(e);
      else groups.push({ day: e.day, rows: [e] });
    });
    const net = visible.reduce((s, e) => s + e.amount, 0);
    const balance = withBalance[0]?.balance ?? openingBalance;
    const [whole, cents] = fmt(balance).split(".");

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
            <p className="mt-1 whitespace-nowrap text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Balance
            </p>
          </div>
          <p className="whitespace-nowrap font-serif text-xl sm:text-3xl leading-none tabular-nums text-foreground">
            {whole}
            <span className="text-sm sm:text-lg text-muted-foreground">.{cents}</span>
          </p>
        </div>

        <div className="mt-2.5" role="tablist" aria-label="Direction">
          <div className="grid grid-cols-3 overflow-hidden rounded-md border border-border sm:inline-grid sm:w-52">
            {FILTERS.map((f, i) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "px-2.5 py-1.5 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                    i > 0 && "border-l border-border",
                    active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            {groups.length === 0 && (
              <p className="py-6 text-center font-serif text-sm italic text-muted-foreground">Nothing here.</p>
            )}
            {groups.map((g) => (
              <section key={g.day} className="mt-3">
                <h4 className="border-b border-border pb-1 font-serif text-sm sm:text-base italic text-foreground">
                  {g.day}
                </h4>
                <ul className="divide-y divide-dashed divide-border">
                  {g.rows.map((e) => (
                    <li key={e.id} className="flex items-start justify-between gap-3 py-2">
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold leading-snug text-foreground">{e.name}</p>
                        {e.note && (
                          <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            {e.note}
                          </p>
                        )}
                      </div>
                      <div className="shrink-0 text-right">
                        <p
                          className={cn(
                            "whitespace-nowrap font-serif text-sm sm:text-base tabular-nums",
                            e.amount > 0 ? "text-primary" : "text-foreground"
                          )}
                        >
                          {signed(e.amount)}
                        </p>
                        <p className="whitespace-nowrap font-serif text-[10px] sm:text-xs italic tabular-nums text-muted-foreground">
                          {fmt(e.balance)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-3 flex items-baseline justify-between gap-2 border-t-2 border-foreground pt-2">
          <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Net</span>
          <span className="font-serif text-sm sm:text-base italic tabular-nums text-foreground">{signed(net)}</span>
        </div>
      </div>
    );
  }
);
Ledger.displayName = "Ledger";

export { Ledger };
export default Ledger;
