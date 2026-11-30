"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

/** Entry card for the gift finder: three quick questions, then ideas. */
export interface GiftFinderQuizCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onStart"> {
  questionCount?: number;
  minutesLabel?: string;
  onStart?: () => void;
}

export const GiftFinderQuizCard = React.forwardRef<HTMLDivElement, GiftFinderQuizCardProps>(
  function GiftFinderQuizCard(
    {
      className,
      questionCount = 3,
      minutesLabel = "under a minute",
      onStart,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-primary/40 bg-primary/10 p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Stuck for an idea?</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Answer {questionCount} questions about them and get ideas that fit your budget. Takes {minutesLabel}.
        </p>
        <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: questionCount }, (_, i) => (
            <span key={i} className="h-1.5 w-8 rounded-full bg-primary/40" />
          ))}
        </div>
        <button
          type="button"
          onClick={onStart}
          className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
        >
          Find a gift <ArrowRightIcon className="h-3 w-3" />
        </button>
      </div>
    );
  }
);

export default GiftFinderQuizCard;
