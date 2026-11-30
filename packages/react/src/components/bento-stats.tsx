"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoSpark, BentoArrowUpIcon, BentoArrowDownIcon } from "./bento-shared";

export interface BentoStatItem {
  label: string;
  value: string;
  /** Delta text, e.g. "+18%". */
  delta?: string;
  /** Trend direction: up renders a success chip, down a primary chip. */
  up?: boolean;
  /** Sparkline points. */
  points?: number[];
  /** Span two columns. */
  wide?: boolean;
}

export interface BentoStatsProps extends React.ComponentPropsWithoutRef<"section"> {
  stats?: BentoStatItem[];
}

const DEFAULT_STATS: BentoStatItem[] = [
  { label: "Copies today", value: "12,483", delta: "+18%", up: true, points: [4, 6, 5, 8, 7, 10, 12], wide: true },
  { label: "Components", value: "557", delta: "+24", up: true, points: [3, 4, 6, 6, 8, 9, 10] },
  { label: "Avg. rating", value: "4.9", delta: "+0.2", up: true, points: [6, 6.4, 6.2, 6.8, 7, 7.4, 7.6] },
  { label: "Open issues", value: "3", delta: "-12", up: false, points: [10, 9, 8, 8, 6, 5, 3] },
];

/** Metrics bento: value tiles with delta chips and sparklines. */
const BentoStats = React.forwardRef<HTMLElement, BentoStatsProps>(
  ({ stats = DEFAULT_STATS, className, ...props }, ref) => (
    <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Stats bento" {...props}>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <article key={s.label} className={cn(BENTO_TILE, "p-4 sm:p-5", s.wide && "col-span-2")}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-muted-foreground">{s.label}</p>
              {s.delta && (
                <span
                  className={cn(
                    "flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                    s.up !== false ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-primary/10 text-primary"
                  )}
                >
                  {s.up !== false ? <BentoArrowUpIcon size={10} strokeWidth={2.4} /> : <BentoArrowDownIcon size={10} strokeWidth={2.4} />}
                  {s.delta}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xl font-black tabular-nums text-foreground sm:text-2xl">{s.value}</p>
            {s.points && <BentoSpark points={s.points} className="mt-2 h-8 w-full" />}
          </article>
        ))}
      </div>
    </section>
  )
);
BentoStats.displayName = "BentoStats";

export { BentoStats };
