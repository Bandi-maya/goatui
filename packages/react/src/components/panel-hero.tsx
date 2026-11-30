"use client";

import * as React from "react";
import { HeroChevron, HeroCtas, HeroEyebrow, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface PanelRow {
  label: string;
  /** Small tag on the row, e.g. "New". */
  tag?: string;
  href?: string;
}

export interface PanelHeroProps extends HeroBaseProps {
  rows: readonly PanelRow[];
}

/** Hero with a release checklist panel on the side. */
const PanelHero = React.forwardRef<HTMLElement, PanelHeroProps>(
  ({ eyebrow, title, sub, rows, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full rounded-xl border border-border bg-card px-5 py-10 sm:px-8", className)} {...props}>
      <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          {eyebrow && <HeroEyebrow>{eyebrow}</HeroEyebrow>}
          <HeroTitle>{title}</HeroTitle>
          {sub && <HeroSub>{sub}</HeroSub>}
          <HeroCtas {...props} />
        </div>
        <aside className="w-full shrink-0 rounded-lg border border-border bg-muted/40 p-2 sm:w-64">
          {rows.map((r) => (
            <a key={r.label} href={r.href ?? "#"} className="flex items-center justify-between gap-2 rounded-md px-2 py-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="flex items-center gap-2 text-xs font-semibold text-foreground">
                {r.label}
                {r.tag && <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-primary">{r.tag}</span>}
              </span>
              <HeroChevron className="text-muted-foreground" />
            </a>
          ))}
        </aside>
      </div>
    </section>
  )
);
PanelHero.displayName = "PanelHero";

export { PanelHero };
