"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CtaStat {
  value: string;
  label: string;
}

export interface CtaStatsProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  stats?: CtaStat[];
  headline?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

/** Stats band with a divided strip of numbers above a call-to-action row. */
const CtaStats = React.forwardRef<HTMLElement, CtaStatsProps>(
  ({ className, "aria-label": ariaLabel, stats = [], headline, ctaLabel, ctaHref = "#", onCtaClick, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        {stats.length > 0 && (
          <div className="grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((s) => (
              <div key={s.label} className="px-2 py-4 text-center sm:px-4 sm:py-6">
                <div className="text-xl font-semibold tabular-nums tracking-tight text-foreground sm:text-4xl">{s.value}</div>
                <div className="mt-0.5 text-xs leading-tight text-muted-foreground sm:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        )}
        {(headline || ctaLabel) && (
          <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
            {headline && <p className="max-w-sm text-balance text-lg font-medium text-foreground sm:text-2xl">{headline}</p>}
            {ctaLabel && (
              <a
                href={ctaHref}
                onClick={onCtaClick}
                className="flex min-h-11 max-w-full items-center break-words rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {ctaLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  )
);
CtaStats.displayName = "CtaStats";

export { CtaStats };
