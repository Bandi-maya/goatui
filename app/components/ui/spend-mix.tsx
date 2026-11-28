"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

export interface SpendLine {
  label: string;
  amount: number;
}
export interface SpendCategory {
  id: string;
  label: string;
  lines: SpendLine[];
}

export interface SpendMixProps extends React.HTMLAttributes<HTMLDivElement> {
  categories?: SpendCategory[];
  title?: string;
  subtitle?: string;
  currency?: string;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_CATEGORIES: SpendCategory[] = [
  { id: "rent", label: "Rent", lines: [{ label: "Apartment", amount: 1200 }] },
  {
    id: "food",
    label: "Food",
    lines: [
      { label: "Groceries", amount: 310 },
      { label: "Eating out", amount: 140 },
    ],
  },
  {
    id: "move",
    label: "Transport",
    lines: [
      { label: "Metro pass", amount: 60 },
      { label: "Taxis", amount: 45 },
    ],
  },
  { id: "fun", label: "Leisure", lines: [{ label: "Cinema", amount: 28 }, { label: "Books", amount: 36 }] },
];

const SpendMix = React.forwardRef<HTMLDivElement, SpendMixProps>(
  ({ className, categories = DEFAULT_CATEGORIES, title = "November", subtitle = "By category", currency = "$", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [open, setOpen] = React.useState<string | null>(null);

    const rows = categories.map((c) => ({ ...c, sum: c.lines.reduce((a, l) => a + l.amount, 0) }));
    const total = rows.reduce((a, r) => a + r.sum, 0);
    const top = Math.max(...rows.map((r) => r.sum));
    const fmt = (n: number) => `${currency}${n.toLocaleString("en-US")}`;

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
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="font-serif text-lg sm:text-xl leading-none tabular-nums text-foreground">{fmt(total)}</span>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {rows.map((r) => {
            const isOpen = open === r.id;
            const pct = total ? Math.round((r.sum / total) * 100) : 0;
            return (
              <li key={r.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : r.id)}
                  className="w-full py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex items-center gap-2">
                    <span className={clsx("shrink-0 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")}>
                      <HugeiconsIcon icon={ArrowDown01Icon} size={14} />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm text-foreground">{r.label}</span>
                    <span className="hidden shrink-0 text-xs tabular-nums text-muted-foreground sm:inline">{pct}%</span>
                    <span className="shrink-0 text-right text-sm tabular-nums text-foreground">{fmt(r.sum)}</span>
                  </span>
                  <span className="mt-1.5 block h-0.5 w-full bg-border">
                    <motion.span
                      className={clsx("block h-full", r.sum === top ? "bg-primary" : "bg-foreground")}
                      initial={false}
                      animate={{ width: `${(r.sum / top) * 100}%` }}
                      transition={reduceMotion ? { duration: 0 } : { duration: 0.25, ease: EASE_OUT }}
                    />
                  </span>
                </button>
                {isOpen && (
                  <motion.ul
                    initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className="mb-2.5 ml-5 space-y-1 border-l border-border pl-3"
                  >
                    {r.lines.map((l) => (
                      <li key={l.label} className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                        <span className="min-w-0 truncate">{l.label}</span>
                        <span className="shrink-0 tabular-nums">{fmt(l.amount)}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
SpendMix.displayName = "SpendMix";

export { SpendMix };
export default SpendMix;
