"use client";

import * as React from "react";
import { HeroChevron, HeroCtas, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface SpotlightRow {
  label: string;
  value: string;
  href?: string;
}

export interface SpotlightHeroProps extends HeroBaseProps {
  /** Badge text, e.g. "v2.0 is live". */
  badge?: string;
  /** Changelog rows in the side card. */
  rows?: readonly SpotlightRow[];
  rowsTitle?: string;
}

/** Hero with a live badge and a release spotlight card. */
const SpotlightHero = React.forwardRef<HTMLElement, SpotlightHeroProps>(
  ({ eyebrow, title, sub, badge, rows = [], rowsTitle = "In this release", className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full rounded-xl border border-border bg-card px-5 py-10 sm:px-8", className)} {...props}>
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          {badge && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[11px] font-semibold text-foreground">
              <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              {badge}
            </span>
          )}
          {eyebrow && <p className="mt-2 text-[11px] font-bold uppercase tracking-widest text-primary">{eyebrow}</p>}
          <HeroTitle>{title}</HeroTitle>
          {sub && <HeroSub>{sub}</HeroSub>}
          <HeroCtas {...props} />
        </div>
        {rows.length > 0 && (
          <aside className="w-full shrink-0 rounded-lg border border-border bg-muted/40 p-3 sm:w-64">
            <p className="px-1 pb-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{rowsTitle}</p>
            {rows.map((r) => (
              <a key={r.label} href={r.href ?? "#"} className="flex items-center justify-between gap-2 rounded-md px-1 py-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="text-xs font-semibold text-foreground">{r.label}</span>
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  {r.value}
                  <HeroChevron />
                </span>
              </a>
            ))}
          </aside>
        )}
      </div>
    </section>
  )
);
SpotlightHero.displayName = "SpotlightHero";

export { SpotlightHero };
