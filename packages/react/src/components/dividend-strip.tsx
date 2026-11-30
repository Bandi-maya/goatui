"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DividendItem {
  symbol: string;
  date: string;
  amount: string;
  /** e.g. "Ex-dividend" or "Payable". */
  kind?: string;
}

export interface DividendStripProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  items: DividendItem[];
}

/** Horizontally scrolling strip of upcoming dividend cards. */
const DividendStrip = React.forwardRef<HTMLElement, DividendStripProps>(
  ({ className, "aria-label": ariaLabel, title = "Upcoming dividends", items, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        {title && <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>}
        <ul className={cn("flex gap-2 overflow-x-auto pb-1", title && "mt-3")} aria-label={ariaLabel}>
          {items.map((d) => (
            <li key={`${d.symbol}-${d.date}`} className="w-32 shrink-0 rounded-xl border border-border bg-card p-3">
              <p className="text-sm font-semibold text-foreground">{d.symbol}</p>
              <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{d.date}</p>
              <p className="mt-2 text-sm font-semibold tabular-nums text-success">{d.amount}</p>
              {d.kind && <p className="text-[10px] uppercase tracking-widest text-muted-foreground/80">{d.kind}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
);
DividendStrip.displayName = "DividendStrip";

export { DividendStrip };
