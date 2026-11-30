"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface LostFoundItem {
  kind: "Lost" | "Found";
  item: string;
  where?: string;
  when?: string;
}

export interface LostFoundMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  items: readonly LostFoundItem[];
  /** Scroll speed in px/s. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** Lost-and-found notices drifting by; Found entries render primary, Lost destructive. */
const LostFoundMarquee = React.forwardRef<HTMLElement, LostFoundMarqueeProps>(
  ({ items, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {items.map((l) => {
          const found = l.kind === "Found";
          return (
            <span key={l.item} className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("shrink-0", found ? "text-primary" : "text-destructive")}>
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <span className={cn("rounded-full px-1.5 py-px text-[9px] font-bold uppercase", found ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive")}>{l.kind}</span>
              <span className="text-xs font-semibold text-foreground">{l.item}</span>
              {l.where && <span className="text-[10px] text-muted-foreground">{l.where}</span>}
              {l.when && <span className="text-[9px] tabular-nums text-muted-foreground">{l.when}</span>}
            </span>
          );
        })}
      </MarqueeTrack>
    </section>
  )
);
LostFoundMarquee.displayName = "LostFoundMarquee";

export { LostFoundMarquee };
