"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const fmtIN = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

/** Gift a show's premium subscription. */
export interface PodcastGiftingCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onGift"> {
  show?: string;
  months?: number;
  price?: number;
  onGift?: () => void;
}

export const PodcastGiftingCard = React.forwardRef<HTMLDivElement, PodcastGiftingCardProps>(
  function PodcastGiftingCard(
    {
      className,
      show = "Builder's Diary Premium",
      months = 3,
      price = 299,
      onGift,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <rect x="3" y="8" width="18" height="4" rx="1" />
            <path d="M12 8v13" />
            <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
            <path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />
          </svg>
        </span>
        <h4 className="mt-2 font-serif text-lg text-foreground">Gift {show}</h4>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {months} months of ad-free episodes and bonus shows for a friend.
        </p>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-border pt-3">
          <span className="text-sm font-semibold text-foreground tabular-nums">{fmtIN(price)}</span>
          <button
            type="button"
            onClick={onGift}
            className="rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Send as a gift
          </button>
        </div>
      </div>
    );
  }
);

export default PodcastGiftingCard;
