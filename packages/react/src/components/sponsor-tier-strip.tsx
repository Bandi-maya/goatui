"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SponsorTierItem {
  name: string;
  href?: string;
}

export interface SponsorTier {
  label: string;
  sponsors: SponsorTierItem[];
}

export interface SponsorTierStripProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  tiers: SponsorTier[];
}

const SIZE = ["text-lg sm:text-xl", "text-base sm:text-lg", "text-sm"];

/** Sponsors grouped by tier: each row sizes its wordmarks by tier rank. */
const SponsorTierStrip = React.forwardRef<HTMLElement, SponsorTierStripProps>(
  ({ className, "aria-label": ariaLabel, title = "Sponsors", tiers, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
        {title && <h2 className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>}
        <div className={cn("space-y-5", title && "mt-5")}>
          {tiers.map((tier, ti) => (
            <div key={tier.label} className={cn("flex flex-col items-center gap-2", ti > 0 && "border-t border-border pt-5")}>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/80">{tier.label}</p>
              <ul className="flex flex-wrap items-baseline justify-center gap-x-6 gap-y-2">
                {tier.sponsors.map((s) => {
                  const cls = cn(
                    "inline-flex min-h-9 items-center rounded-lg px-1 font-semibold tracking-tight text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    SIZE[Math.min(ti, SIZE.length - 1)]
                  );
                  return (
                    <li key={s.name}>
                      {s.href ? <a href={s.href} className={cls}>{s.name}</a> : <span className={cls}>{s.name}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
);
SponsorTierStrip.displayName = "SponsorTierStrip";

export { SponsorTierStrip };
