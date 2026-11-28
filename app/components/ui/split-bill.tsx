"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface BillShare {
  id: string | number;
  name: string;
  amount: number;
  paid?: boolean;
}

export interface SplitBillProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  shares?: BillShare[];
  title?: string;
  caption?: string;
  currency?: string;
  onChange?: (paidIds: Array<string | number>) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_SHARES: BillShare[] = [
  { id: 1, name: "Maya", amount: 34.5, paid: true },
  { id: 2, name: "Ravi", amount: 28 },
  { id: 3, name: "Jo", amount: 41.25 },
  { id: 4, name: "Sana", amount: 16.25 },
];

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

const SplitBill = React.forwardRef<HTMLDivElement, SplitBillProps>(
  ({ className, shares = DEFAULT_SHARES, title = "Dinner", caption = "Split four ways", currency = "$", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [paid, setPaid] = React.useState<Set<string | number>>(
      () => new Set(shares.filter((s) => s.paid).map((s) => s.id))
    );

    const toggle = (id: string | number) =>
      setPaid((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        onChange?.(Array.from(next));
        return next;
      });

    const total = shares.reduce((a, s) => a + s.amount, 0);
    const settled = shares.filter((s) => paid.has(s.id)).reduce((a, s) => a + s.amount, 0);
    const left = total - settled;
    const pct = total ? (settled / total) * 100 : 0;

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
          <p className="mt-1 font-serif text-xs sm:text-sm italic text-muted-foreground">{caption}</p>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {shares.map((s) => {
            const on = paid.has(s.id);
            return (
              <li key={s.id} className="flex items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className={clsx("truncate text-xs sm:text-sm font-semibold leading-snug transition-colors duration-150", on ? "text-muted-foreground" : "text-foreground")}>
                    {s.name}
                  </p>
                  <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {on ? "Paid" : "Owes"}
                  </p>
                </div>
                <span
                  className={clsx(
                    "font-serif text-sm sm:text-lg tabular-nums transition-colors duration-150",
                    on ? "text-muted-foreground line-through decoration-1" : "text-foreground"
                  )}
                >
                  {money(s.amount, currency)}
                </span>
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  onClick={() => toggle(s.id)}
                  aria-pressed={on}
                  aria-label={on ? `Mark ${s.name} as unpaid` : `Mark ${s.name} as paid`}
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

        <div className="border-t-2 border-foreground pt-2">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              {left > 0 ? "Left" : "Settled"}
            </span>
            <span className={clsx("font-serif text-xl sm:text-2xl leading-none tabular-nums", left > 0 ? "text-foreground" : "text-primary")}>
              {money(left, currency)}
            </span>
          </div>
          <div className="mt-2 h-[2px] w-full bg-border" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label="Collected">
            <motion.div
              className="h-full bg-foreground"
              initial={false}
              animate={{ width: `${pct}%` }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT }}
            />
          </div>
        </div>
      </div>
    );
  }
);
SplitBill.displayName = "SplitBill";

export { SplitBill };
export default SplitBill;
