"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvCheck, PvShield } from "./privacy-shared";

export interface PrivacyCheckupCardProps {
  step?: number;
  totalSteps?: number;
  title?: string;
  description?: string;
  /** 0-100 overall privacy score shown in the header. */
  score?: number;
  done?: boolean;
  onReview?: () => void;
  className?: string;
}

const PrivacyCheckupCard = React.forwardRef<HTMLDivElement, PrivacyCheckupCardProps>(
  (
    {
      step = 2,
      totalSteps = 5,
      title = "Review who can see your activity",
      description = "Your activity status is visible to everyone. Limit it to people you know.",
      score = 72,
      done = false,
      onReview,
      className,
    },
    ref,
  ) => {
    const scoreTone = score >= 80 ? "text-primary" : score >= 50 ? "text-foreground" : "text-destructive";
    return (
      <div ref={ref} className={cn("rounded-xl border border-border bg-card p-4", className)}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">{done ? <PvCheck /> : <PvShield />}</span>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Checkup step {step} of {totalSteps}
            </p>
          </div>
          <span className={cn("text-sm font-bold", scoreTone)} data-testid="checkup-score" aria-label={`Privacy score ${score} out of 100`}>
            {score}
          </span>
        </div>
        <div className="mt-2 flex gap-1" aria-hidden>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <span key={i} className={cn("h-1 flex-1 rounded-full", i < step ? "bg-primary" : "bg-muted")} />
          ))}
        </div>
        <h3 className="mt-3 text-sm font-semibold text-foreground">{title}</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        {onReview && !done ? (
          <button
            type="button"
            onClick={onReview}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
          >
            Review now
          </button>
        ) : null}
        {done ? <p className="mt-3 text-xs font-medium text-primary">Done</p> : null}
      </div>
    );
  },
);
PrivacyCheckupCard.displayName = "PrivacyCheckupCard";
export { PrivacyCheckupCard };
