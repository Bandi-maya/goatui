"use client";

import * as React from "react";
import { HeroCtas, HeroEyebrow, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export type SplitScreenHeroProps = HeroBaseProps;

/** Hero with copy on the left and a framed app preview skeleton on the right. */
const SplitScreenHero = React.forwardRef<HTMLElement, SplitScreenHeroProps>(
  ({ eyebrow, title, sub, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full rounded-xl border border-border bg-card px-5 py-10 sm:px-8", className)} {...props}>
      <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
        <div className="max-w-md">
          {eyebrow && <HeroEyebrow>{eyebrow}</HeroEyebrow>}
          <HeroTitle>{title}</HeroTitle>
          {sub && <HeroSub>{sub}</HeroSub>}
          <HeroCtas {...props} />
        </div>
        <div aria-hidden="true" className="w-full max-w-sm shrink-0 overflow-hidden rounded-lg border border-border bg-muted/40 shadow-sm">
          <div className="flex gap-1 border-b border-border bg-card px-2.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
            <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
            <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
          </div>
          <div className="flex gap-2 p-2.5">
            <div className="flex w-12 flex-col gap-1.5">
              <i className="h-1.5 rounded bg-muted-foreground/25" />
              <i className="h-1.5 rounded bg-muted-foreground/25" />
              <i className="h-1.5 rounded bg-muted-foreground/25" />
              <i className="h-1.5 rounded bg-muted-foreground/25" />
            </div>
            <div className="flex-1 space-y-1.5">
              <b className="block h-2.5 w-1/2 rounded bg-foreground/20" />
              <i className="block h-1.5 rounded bg-muted-foreground/25" />
              <i className="block h-1.5 w-3/4 rounded bg-muted-foreground/25" />
              <div className="flex gap-1.5 pt-1">
                <em className="h-10 flex-1 rounded bg-primary/15" />
                <em className="h-10 flex-1 rounded bg-primary/15" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
);
SplitScreenHero.displayName = "SplitScreenHero";

export { SplitScreenHero };
