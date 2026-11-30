"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VisitReviewPromptProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRate"> {
  visitLabel?: string;
  onRate?: (stars: number) => void;
  onLater?: () => void;
}

const VisitReviewPrompt = React.forwardRef<HTMLDivElement, VisitReviewPromptProps>(
  (
    {
      className,
      visitLabel = "How was your haircut with Arjun?",
      onRate,
      onLater,
      ...props
    },
    ref
  ) => {
    const [rated, setRated] = React.useState<number | null>(null);
    const [hover, setHover] = React.useState(0);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 text-center sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {rated ? (
          <p role="status" className="text-sm text-foreground">
            Thanks for the {rated}-star rating - the review box is open below.
          </p>
        ) : (
          <>
            <h3 className="font-serif text-lg text-foreground">{visitLabel}</h3>
            <div
              role="radiogroup"
              aria-label="Star rating"
              className="mt-2 flex justify-center gap-1"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={rated === n}
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => {
                    setRated(n);
                    onRate?.(n);
                  }}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "text-xl leading-none",
                      n <= (hover || rated || 0) ? "text-warning" : "text-border"
                    )}
                  >
                    ★
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onLater}
              className="mt-1 text-[11px] text-muted-foreground underline-offset-2 hover:underline"
            >
              Maybe later
            </button>
          </>
        )}
      </div>
    );
  }
);
VisitReviewPrompt.displayName = "VisitReviewPrompt";

export { VisitReviewPrompt };
