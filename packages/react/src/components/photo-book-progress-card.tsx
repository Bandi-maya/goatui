"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const fmtIN = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

/** Photobook draft progress with a continue action. */
export interface PhotoBookProgressCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onContinue"> {
  title?: string;
  pagesDone?: number;
  pagesTotal?: number;
  price?: number;
  onContinue?: () => void;
}

export const PhotoBookProgressCard = React.forwardRef<HTMLDivElement, PhotoBookProgressCardProps>(
  function PhotoBookProgressCard(
    {
      className,
      title = "Goa trip photobook",
      pagesDone = 14,
      pagesTotal = 24,
      price = 1499,
      onContinue,
      ...props
    },
    ref
  ) {
    const pct = Math.round((pagesDone / pagesTotal) * 100);
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="truncate font-serif text-lg text-foreground">{title}</h4>
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
            {pagesDone}/{pagesTotal} pages
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-label={`${pct}% of the photobook laid out`}
          className="mt-2.5 h-1.5 w-full rounded-full bg-border"
        >
          <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-sm text-muted-foreground">
            Hardcover · <span className="font-medium text-foreground tabular-nums">{fmtIN(price)}</span>
          </span>
          <button
            type="button"
            onClick={onContinue}
            className="rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Continue layout
          </button>
        </div>
      </div>
    );
  }
);

export default PhotoBookProgressCard;
