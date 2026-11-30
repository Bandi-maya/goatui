"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface OrderRatingPromptProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSubmit"> {
  /** e.g. "How was your Olive & Vine order?" */
  title?: string;
  rating?: number;
  defaultRating?: number;
  onRatingChange?: (rating: number) => void;
  /** Quick feedback tags, e.g. ["Tasty", "Late", "Cold"]. */
  tags?: string[];
  selectedTags?: string[];
  onTagsChange?: (tags: string[]) => void;
  onSubmit?: () => void;
}

/** Order rating prompt: star rating with quick feedback tags for a delivered order. */
export const OrderRatingPrompt = React.forwardRef<HTMLDivElement, OrderRatingPromptProps>(function OrderRatingPrompt(
  { className, title, rating, defaultRating = 0, onRatingChange, tags = [], selectedTags, onTagsChange, onSubmit, ...props }, ref
) {
  const [current, setCurrent] = useControllable<number>(rating, defaultRating, onRatingChange);
  const chosen = selectedTags ?? [];
  const toggleTag = (t: string) => onTagsChange?.(chosen.includes(t) ? chosen.filter((x) => x !== t) : [...chosen, t]);
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4 text-center text-card-foreground", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <div role="radiogroup" aria-label="Order rating" className="mt-2.5 flex justify-center gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={current === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onClick={() => setCurrent(n)}
            className={cn("rounded p-0.5 transition-transform duration-150 ease-out active:scale-90 motion-reduce:transition-none", FOCUS_RING)}
          >
            <svg width="22" height="22" viewBox="0 0 20 20" aria-hidden="true" className={n <= current ? "fill-warning" : "fill-muted"}>
              <path d="M10 1.6l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.7-5 2.7.9-5.6-4-4 5.6-.8Z" />
            </svg>
          </button>
        ))}
      </div>
      {current > 0 && tags.length > 0 && (
        <div className="mt-2.5 flex flex-wrap justify-center gap-1.5">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={chosen.includes(t)}
              onClick={() => toggleTag(t)}
              className={cn(
                "rounded-full border px-2.5 py-1 text-xs transition-colors duration-150 ease-out motion-reduce:transition-none",
                chosen.includes(t) ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground",
                FOCUS_RING
              )}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      {onSubmit && (
        <button
          type="button"
          onClick={onSubmit}
          disabled={current === 0}
          className={cn("mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 ease-out active:scale-[0.98] disabled:opacity-40 motion-reduce:transition-none", FOCUS_RING)}
        >
          Submit rating
        </button>
      )}
    </div>
  );
});
