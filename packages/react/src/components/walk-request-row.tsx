"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Ask for a walk: which day, what time, how long. */
export interface WalkRequestRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRequest"> {
  petName?: string;
  dayLabel?: string;
  timeLabel?: string;
  durationOptions?: number[];
  onRequest?: (durationMinutes: number) => void;
}

export const WalkRequestRow = React.forwardRef<HTMLDivElement, WalkRequestRowProps>(
  function WalkRequestRow(
    {
      className,
      petName = "Sample Dog",
      dayLabel = "tomorrow",
      timeLabel = "around noon",
      durationOptions = [30, 45, 60],
      onRequest,
      ...props
    },
    ref
  ) {
    const [duration, setDuration] = React.useState(30);
    const [sent, setSent] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">
          Walk {petName} {dayLabel}, {timeLabel}
        </p>
        <div className="mt-2 flex gap-1.5" role="radiogroup" aria-label="Walk duration">
          {durationOptions.map((d) => (
            <button
              key={d}
              type="button"
              role="radio"
              aria-checked={duration === d}
              onClick={() => {
                setDuration(d);
                setSent(false);
              }}
              className={cn(
                "rounded-full border px-2.5 py-1 text-xs tabular-nums transition-colors active:scale-[0.97] motion-reduce:transition-none",
                duration === d
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-transparent text-muted-foreground hover:bg-muted"
              )}
            >
              {d} min
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setSent(true);
            onRequest?.(duration);
          }}
          disabled={sent}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {sent ? "Request sent" : "Request this walk"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {sent
            ? `${duration} min, ${dayLabel} ${timeLabel}. Your walker confirms within the hour.`
            : "Pick a length and send it to your walker."}
        </p>
      </div>
    );
  }
);

export default WalkRequestRow;
