"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CourseProgressHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title: string;
  /** e.g. "Design systems". */
  category?: string;
  lessonsDone: number;
  lessonsTotal: number;
  /** Continue button target. */
  continueLabel?: string;
  onContinue?: () => void;
}

/** Course header: SVG progress ring with percent, lesson count and a continue action. */
const CourseProgressHeader = React.forwardRef<HTMLElement, CourseProgressHeaderProps>(
  ({ className, "aria-label": ariaLabel, title, category, lessonsDone, lessonsTotal, continueLabel = "Continue", onContinue, ...props }, ref) => {
    const pct = lessonsTotal > 0 ? Math.min(100, (lessonsDone / lessonsTotal) * 100) : 0;
    const R = 15.9155;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="mx-auto flex max-w-2xl items-center gap-4 px-4 py-6 sm:px-6">
          <div
            role="img"
            aria-label={`${pct.toFixed(0)} percent complete, ${lessonsDone} of ${lessonsTotal} lessons`}
            className="relative size-16 shrink-0"
          >
            <svg viewBox="0 0 42 42" className="size-full -rotate-90" aria-hidden>
              <circle cx="21" cy="21" r={R} fill="none" strokeWidth="4" className="stroke-muted" />
              <circle
                cx="21"
                cy="21"
                r={R}
                fill="none"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${pct} ${100 - pct}`}
                className="stroke-primary transition-[stroke-dasharray] motion-reduce:transition-none"
              />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-sm font-semibold tabular-nums text-foreground">{pct.toFixed(0)}%</span>
          </div>
          <div className="min-w-0 flex-1">
            {category && <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{category}</p>}
            <h2 className="truncate text-lg font-semibold tracking-tight text-foreground">{title}</h2>
            <p className="text-xs tabular-nums text-muted-foreground">
              {lessonsDone} of {lessonsTotal} lessons
            </p>
          </div>
          {onContinue && (
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex min-h-11 shrink-0 items-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {continueLabel}
            </button>
          )}
        </div>
      </section>
    );
  }
);
CourseProgressHeader.displayName = "CourseProgressHeader";

export { CourseProgressHeader };
