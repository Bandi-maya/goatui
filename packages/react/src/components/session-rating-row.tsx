"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SessionRatingRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title: string;
  speaker?: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (stars: number) => void;
  /** Total stars. Default 5. */
  max?: number;
  thanksLabel?: string;
}

const Star = ({ filled }: { filled: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

/** Session rating row: title, speaker and tappable stars with a thanks state. */
const SessionRatingRow = React.forwardRef<HTMLElement, SessionRatingRowProps>(
  ({ className, "aria-label": ariaLabel, title, speaker, value, defaultValue = 0, onValueChange, max = 5, thanksLabel = "Thanks for rating", ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const rating = value ?? inner;
    const rate = (n: number) => {
      if (value === undefined) setInner(n);
      onValueChange?.(n);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto flex max-w-2xl flex-wrap items-center gap-x-4 gap-y-2 border-b border-border px-4 py-4 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground sm:text-base">{title}</p>
            {speaker && <p className="text-xs text-muted-foreground">{speaker}</p>}
          </div>
          {rating > 0 ? (
            <p className="flex items-center gap-2 text-sm text-muted-foreground" aria-live="polite">
              <span className="flex text-primary" aria-hidden>
                {Array.from({ length: max }, (_, i) => <Star key={i} filled={i < rating} />)}
              </span>
              <span>{thanksLabel}</span>
            </p>
          ) : (
            <div role="radiogroup" aria-label={ariaLabel} className="flex">
              {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={rating === n}
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  onClick={() => rate(n)}
                  className="inline-flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Star filled={false} />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }
);
SessionRatingRow.displayName = "SessionRatingRow";

export { SessionRatingRow };
