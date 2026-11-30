"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface TestimonialItem {
  text: string;
  name: string;
  /** Star rating 0-5. */
  stars?: number;
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true" className={filled ? "fill-primary text-primary" : "text-muted-foreground/30"} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
    </svg>
  );
}

function ReviewCard({ r }: { r: TestimonialItem }) {
  const stars = Math.max(0, Math.min(5, Math.round(r.stars ?? 5)));
  return (
    <figure className="mx-2 flex w-60 shrink-0 flex-col gap-2 rounded-md border border-border bg-card p-3.5 shadow-sm">
      <span className="flex gap-0.5" role="img" aria-label={`${stars} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} filled={i < stars} />
        ))}
      </span>
      <blockquote className="m-0 line-clamp-2 text-[11px] leading-snug text-foreground">{r.text}</blockquote>
      <figcaption className="text-[10px] font-semibold text-muted-foreground">{r.name}</figcaption>
    </figure>
  );
}

export interface TestimonialCardsMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  reviews: readonly TestimonialItem[];
  /** Scroll speed in px/s of the first row. Default 60. */
  speed?: number;
  "aria-label": string;
}

/** Two rows of review cards drifting opposite ways; hovering holds a row. */
const TestimonialCardsMarquee = React.forwardRef<HTMLElement, TestimonialCardsMarqueeProps>(
  ({ reviews, speed = 60, className, "aria-label": ariaLabel, ...props }, ref) => {
    const half = Math.ceil(reviews.length / 2);
    const rowA = reviews.slice(0, half);
    const rowB = reviews.length > 1 ? reviews.slice(half) : reviews;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
        <div className="space-y-1 overflow-hidden rounded-md border border-border bg-muted/40 py-1">
          <MarqueeTrack speed={speed} fade className="py-1.5">
            {rowA.map((r) => (
              <ReviewCard key={r.name} r={r} />
            ))}
          </MarqueeTrack>
          <MarqueeTrack speed={speed * 0.85} reverse fade className="py-1.5">
            {rowB.map((r) => (
              <ReviewCard key={r.name} r={r} />
            ))}
          </MarqueeTrack>
        </div>
      </section>
    );
  }
);
TestimonialCardsMarquee.displayName = "TestimonialCardsMarquee";

export { TestimonialCardsMarquee };
