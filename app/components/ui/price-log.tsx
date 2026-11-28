"use client";

import * as React from "react";
import { clsx } from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

export interface PriceEntry {
  date: string;
  price: number;
}

export interface PriceLogProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: PriceEntry[];
  title?: string;
  subtitle?: string;
  currency?: string;
}

const DEFAULT_ENTRIES: PriceEntry[] = [
  { date: "3 Nov", price: 129 },
  { date: "10 Nov", price: 119 },
  { date: "17 Nov", price: 124 },
  { date: "24 Nov", price: 99 },
  { date: "28 Nov", price: 104 },
];

const PriceLog = React.forwardRef<HTMLDivElement, PriceLogProps>(
  ({ className, entries = DEFAULT_ENTRIES, title = "Price log", subtitle = "Trail shoes", currency = "$", ...props }, ref) => {
    const [newestFirst, setNewestFirst] = React.useState(true);

    // entries are given oldest first; delta is always against the previous entry in time
    const withDelta = entries.map((e, i) => ({ ...e, delta: i === 0 ? null : e.price - entries[i - 1].price }));
    const rows = newestFirst ? [...withDelta].reverse() : withDelta;
    const low = Math.min(...entries.map((e) => e.price));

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
            <p className="mt-1 font-serif text-xs sm:text-sm italic text-muted-foreground">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setNewestFirst((v) => !v)}
            aria-label={newestFirst ? "Sorted newest first" : "Sorted oldest first"}
            className="flex shrink-0 items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {newestFirst ? "Newest" : "Oldest"}
            <span className={clsx("transition-transform duration-200", !newestFirst && "rotate-180")}>
              <HugeiconsIcon icon={ArrowDown01Icon} size={12} />
            </span>
          </button>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {rows.map((r) => (
            <li key={r.date} className="flex items-baseline gap-2 py-2.5">
              <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{r.date}</span>
              <span className={clsx("w-9 shrink-0 text-right text-[10px] tabular-nums", r.delta === null ? "text-transparent" : r.delta < 0 ? "text-primary" : "text-muted-foreground")}>
                {r.delta === null ? "-" : r.delta < 0 ? `-${-r.delta}` : `+${r.delta}`}
              </span>
              <span
                className={clsx(
                  "w-12 shrink-0 text-right font-serif text-base tabular-nums",
                  r.price === low ? "text-primary" : "text-foreground"
                )}
              >
                {currency}
                {r.price}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
PriceLog.displayName = "PriceLog";

export { PriceLog };
export default PriceLog;
