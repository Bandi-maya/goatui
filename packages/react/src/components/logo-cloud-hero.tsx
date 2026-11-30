"use client";

import * as React from "react";
import { HeroCtas, HeroEyebrow, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface LogoCloudHeroProps extends HeroBaseProps {
  /** Wordmarks shown in the strip. */
  logos: readonly string[];
  logosLabel?: string;
}

/** Hero with a wordmark strip of teams below the copy. */
const LogoCloudHero = React.forwardRef<HTMLElement, LogoCloudHeroProps>(
  ({ eyebrow, title, sub, logos, logosLabel = "Teams using this", className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full rounded-xl border border-border bg-card px-5 py-12 sm:px-8", className)} {...props}>
      <div className="max-w-xl">
        {eyebrow && <HeroEyebrow>{eyebrow}</HeroEyebrow>}
        <HeroTitle>{title}</HeroTitle>
        {sub && <HeroSub>{sub}</HeroSub>}
        <HeroCtas {...props} />
      </div>
      {logos.length > 0 && (
        <div aria-label={logosLabel} className="mt-8 flex flex-wrap items-center divide-x divide-border border-t border-border pt-5">
          {logos.map((l) => (
            <span key={l} className="px-4 py-1 text-sm font-bold tracking-wide text-muted-foreground/70 first:pl-0">
              {l}
            </span>
          ))}
        </div>
      )}
    </section>
  )
);
LogoCloudHero.displayName = "LogoCloudHero";

export { LogoCloudHero };
