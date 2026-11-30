"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

function Star({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={cn("h-3.5 w-3.5", filled ? "fill-warning text-warning" : "fill-border text-border")}
      aria-hidden="true"
    >
      <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9z" />
    </svg>
  );
}

/** One featured customer review pulled to the top of the page. */
export interface ReviewHighlightCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onHelpful"> {
  rating?: number;
  title?: string;
  snippet?: string;
  reviewer?: string;
  dateLabel?: string;
  verified?: boolean;
  helpfulCount?: number;
  onHelpful?: () => void;
}

export const ReviewHighlightCard = React.forwardRef<HTMLDivElement, ReviewHighlightCardProps>(
  function ReviewHighlightCard(
    {
      className,
      rating = 5,
      title = "Fits like it was stitched for me",
      snippet = "Ordered my usual medium and the shoulder seam sits exactly right. Fabric survived three washes without pilling, which none of my earlier tees managed.",
      reviewer = "Aditi Rao",
      dateLabel = "12 Nov 2026",
      verified = true,
      helpfulCount = 214,
      onHelpful,
      ...props
    },
    ref
  ) {
    const [voted, setVoted] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <span className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} filled={i < rating} />
            ))}
          </span>
          <p className="truncate text-sm font-medium text-foreground">{title}</p>
        </div>
        <blockquote className="mt-2 border-l-2 border-primary/40 pl-3 font-serif text-sm leading-relaxed text-foreground">
          {snippet}
        </blockquote>
        <div className="mt-3 flex items-center gap-2 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          <span className="truncate font-medium text-foreground">{reviewer}</span>
          {verified ? (
            <span className="inline-flex items-center gap-1 text-success">
              <CheckIcon className="h-3 w-3" /> Verified buyer
            </span>
          ) : null}
          <span className="tabular-nums">{dateLabel}</span>
          <button
            type="button"
            onClick={() => {
              setVoted((v) => !v);
              onHelpful?.();
            }}
            className={cn(
              "ml-auto rounded-full border px-2.5 py-1 text-xs transition-colors tabular-nums",
              voted
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-transparent text-muted-foreground hover:border-primary/50"
            )}
          >
            Helpful ({(helpfulCount + (voted ? 1 : 0)).toLocaleString("en-IN")})
          </button>
        </div>
      </div>
    );
  }
);

export default ReviewHighlightCard;
