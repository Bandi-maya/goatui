"use client";

import * as React from "react";
import { cn } from "../lib/utils";

function Star({ filled, size = 14 }: { filled: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export interface ReviewRatingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  /** Average score, e.g. 4.6. */
  score: number;
  reviewCount?: number;
  /** Five percentages, 5-star first. */
  distribution?: readonly number[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (rating: number) => void;
  ratePrompt?: string;
  helpfulYes?: number;
  helpfulNo?: number;
  onHelpful?: (helpful: boolean) => void;
}

/** An aggregate rating with a distribution, a star radiogroup and a helpful vote. */
const ReviewRatingCard = React.forwardRef<HTMLDivElement, ReviewRatingCardProps>(
  (
    {
      score,
      reviewCount,
      distribution = [],
      value,
      defaultValue = 0,
      onValueChange,
      ratePrompt = "Rate this",
      helpfulYes,
      helpfulNo,
      onHelpful,
      className,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultValue);
    const mine = value ?? inner;
    const [hover, setHover] = React.useState(0);
    const [helpful, setHelpful] = React.useState<null | boolean>(null);
    const choose = (i: number) => {
      const next = mine === i ? 0 : i;
      if (value === undefined) setInner(next);
      if (next !== mine) onValueChange?.(next);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <div className="flex items-center gap-3">
          <b className="text-3xl font-black tabular-nums text-foreground">{score}</b>
          <div>
            <span className="flex text-primary" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} filled={i <= Math.round(score)} />
              ))}
            </span>
            {reviewCount !== undefined && <span className="text-[11px] text-muted-foreground">{reviewCount} reviews</span>}
          </div>
        </div>
        {distribution.length > 0 && (
          <div className="mt-3 space-y-1">
            {distribution.map((v, i) => (
              <div key={i} className="flex items-center gap-2 text-[10px] text-muted-foreground">
                <span className="w-6 tabular-nums">{distribution.length - i}★</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <i className="block h-full rounded-full bg-primary" style={{ width: v + "%" }} />
                </span>
                <span className="w-8 text-right tabular-nums">{v}%</span>
              </div>
            ))}
          </div>
        )}
        <hr className="my-3 border-border" />
        <p className="text-[11px] text-muted-foreground">{ratePrompt}</p>
        <div role="radiogroup" aria-label="Your rating" className="mt-1 flex" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={mine === i}
              aria-label={i + " star"}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onClick={() => choose(i)}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                i <= (hover || mine) ? "text-primary" : "text-muted-foreground/50"
              )}
            >
              <Star filled={i <= (hover || mine)} size={22} />
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-[11px] text-muted-foreground">
          {mine ? `You rated ${mine} star${mine > 1 ? "s" : ""}. Thanks!` : "Tap a star."}
        </p>
        {onHelpful && (
          <div className="mt-2 flex items-center gap-2 border-t border-border pt-2">
            <span className="flex-1 text-[11px] text-muted-foreground">Was this summary helpful?</span>
            {([true, false] as const).map((v) => (
              <button
                key={String(v)}
                type="button"
                aria-pressed={helpful === v}
                onClick={() => {
                  setHelpful(v);
                  onHelpful(v);
                }}
                className={cn(
                  "flex h-11 items-center rounded-full border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  helpful === v ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground hover:bg-muted"
                )}
              >
                {v ? "Yes" : "No"}
                {helpful === v && (v ? helpfulYes !== undefined ? ` · ${helpfulYes}` : "" : helpfulNo !== undefined ? ` · ${helpfulNo}` : "")}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
);
ReviewRatingCard.displayName = "ReviewRatingCard";

export { ReviewRatingCard };
