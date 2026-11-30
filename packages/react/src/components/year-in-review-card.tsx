"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface YearStat {
  id: string;
  label: string;
  value: string;
}

const DEFAULT_STATS: YearStat[] = [
  { id: "photos", label: "Photos", value: "3,412" },
  { id: "videos", label: "Videos", value: "214" },
  { id: "places", label: "Places", value: "18" },
];

/** Year-in-review recap card for the library. */
export interface YearInReviewCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOpen"> {
  year?: number;
  highlight?: string;
  stats?: YearStat[];
  onOpen?: () => void;
}

export const YearInReviewCard = React.forwardRef<HTMLDivElement, YearInReviewCardProps>(
  function YearInReviewCard(
    {
      className,
      year = 2025,
      highlight = "Your most photographed month was October.",
      stats = DEFAULT_STATS,
      onOpen,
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
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-primary">
          Year in review
        </span>
        <h4 className="mt-2 font-serif text-lg text-foreground">Your {year} in photos</h4>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {stats.map((s) => (
            <div key={s.id} className="rounded-md border border-border px-2 py-2 text-center">
              <p className="text-base font-semibold text-foreground tabular-nums">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-xs text-muted-foreground">{highlight}</p>
        <button
          type="button"
          onClick={onOpen}
          className="mt-3 w-full rounded-md border border-primary bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
        >
          Watch the recap
        </button>
      </div>
    );
  }
);

export default YearInReviewCard;
