"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecapStat {
  value: string;
  label: string;
}

export interface RecapHighlight {
  title: string;
  sub?: string;
}

export interface RecapHighlightsProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  /** Lead stat rendered large in the wide card. */
  lead?: RecapStat;
  stats?: RecapStat[];
  highlights?: RecapHighlight[];
}

/** Event recap: one big lead number, a row of stats and a grid of highlight cards. */
const RecapHighlights = React.forwardRef<HTMLElement, RecapHighlightsProps>(
  ({ className, "aria-label": ariaLabel, title = "That was the year", lead, stats = [], highlights = [], ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
        {title && <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
        <div className={cn("grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4", title && "mt-6")}>
          {lead && (
            <div className="flex flex-col justify-center rounded-xl bg-primary p-5 text-primary-foreground sm:col-span-2">
              <p className="text-3xl font-semibold tabular-nums tracking-tight sm:text-4xl">{lead.value}</p>
              <p className="mt-1 text-sm text-primary-foreground/80">{lead.label}</p>
            </div>
          )}
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-5">
              <p className="text-xl font-semibold tabular-nums tracking-tight text-foreground sm:text-2xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
          {highlights.map((h) => (
            <div key={h.title} className="rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted/40 motion-reduce:transition-none">
              <p className="text-sm font-semibold text-foreground">{h.title}</p>
              {h.sub && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{h.sub}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
);
RecapHighlights.displayName = "RecapHighlights";

export { RecapHighlights };
