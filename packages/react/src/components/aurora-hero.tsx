"use client";

import * as React from "react";
import { HeroCtas, HeroEyebrow, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface AuroraHeroStat {
  value: string;
  label: string;
}

export interface AuroraHeroProps extends HeroBaseProps {
  /** Index-rail stats on the side. */
  stats?: readonly AuroraHeroStat[];
  /** Rule labels above the title, e.g. ["No. 01", "Component library"]. */
  rule?: readonly [string, string];
}

/** Editorial hero: rule line, offset plates and an index rail of stats. */
const AuroraHero = React.forwardRef<HTMLElement, AuroraHeroProps>(
  ({ eyebrow, title, sub, stats = [], rule, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("relative w-full overflow-hidden rounded-xl border border-border bg-card px-5 py-10 sm:px-8", className)} {...props}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -left-10 top-6 h-40 w-40 rounded-full bg-muted" />
        <span className="absolute -right-8 bottom-4 h-28 w-28 rounded-full bg-primary/10" />
      </div>
      <div className="relative flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          {rule && (
            <div className="flex items-center justify-between gap-4 border-b border-border pb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              <span>{rule[0]}</span>
              <span>{rule[1]}</span>
            </div>
          )}
          {eyebrow && <HeroEyebrow className="mt-3">{eyebrow}</HeroEyebrow>}
          <HeroTitle>{title}</HeroTitle>
          {sub && <HeroSub>{sub}</HeroSub>}
          <HeroCtas {...props} />
        </div>
        {stats.length > 0 && (
          <aside className="flex shrink-0 gap-6 sm:flex-col sm:gap-3 sm:border-l sm:border-border sm:pl-6">
            {stats.map((s) => (
              <div key={s.label}>
                <span className="block text-xl font-black tabular-nums text-foreground">{s.value}</span>
                <span className="block text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{s.label}</span>
              </div>
            ))}
          </aside>
        )}
      </div>
    </section>
  )
);
AuroraHero.displayName = "AuroraHero";

export { AuroraHero };
