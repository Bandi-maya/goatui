"use client";

import * as React from "react";
import { HeroCtas, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface AvatarStackHeroProps extends HeroBaseProps {
  /** Initials shown in the stack. */
  avatars: readonly string[];
  /** Rating score, e.g. 4.9. */
  rating?: number;
  /** Rating caption, e.g. "4.9 from 2,100 builders". */
  ratingText?: string;
  quote?: string;
}

/** Hero with a social-proof card: avatar stack, star rating and a quote. */
const AvatarStackHero = React.forwardRef<HTMLElement, AvatarStackHeroProps>(
  ({ eyebrow, title, sub, avatars, rating = 5, ratingText, quote, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full rounded-xl border border-border bg-card px-5 py-10 sm:px-8", className)} {...props}>
      <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          {eyebrow && <p className="text-[11px] font-bold uppercase tracking-widest text-primary">{eyebrow}</p>}
          <HeroTitle>{title}</HeroTitle>
          {sub && <HeroSub>{sub}</HeroSub>}
          <HeroCtas {...props} />
        </div>
        <aside className="w-full shrink-0 rounded-lg border border-border bg-muted/40 p-4 sm:w-72">
          <div aria-hidden="true" className="flex -space-x-2">
            {avatars.map((a) => (
              <span key={a} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-primary/10 text-[10px] font-bold text-primary">
                {a}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-1.5" role="img" aria-label={`Rated ${rating} out of 5`}>
            {Array.from({ length: 5 }, (_, i) => (
              <svg key={i} width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className={i < Math.round(rating) ? "text-primary" : "text-muted-foreground/40"}>
                <path d="M8 1.6l2 4.1 4.5.6-3.3 3.1.8 4.5L8 11.8l-4 2.1.8-4.5L1.5 6.3l4.5-.6z" fill="currentColor" />
              </svg>
            ))}
            {ratingText && <span className="ml-1 text-[11px] font-semibold text-muted-foreground">{ratingText}</span>}
          </div>
          {quote && <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{"“" + quote + "”"}</p>}
        </aside>
      </div>
    </section>
  )
);
AvatarStackHero.displayName = "AvatarStackHero";

export { AvatarStackHero };
