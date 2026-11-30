"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottyBreak {
  id: string;
  timeLabel: string;
}

/** Midday yard breaks, and the one you can skip when work runs long. */
export interface PottyBreakScheduleRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSkip"> {
  petName?: string;
  breaks?: PottyBreak[];
  onSkip?: (id: string) => void;
}

const DEFAULT_BREAKS: PottyBreak[] = [
  { id: "morning", timeLabel: "8:00 AM" },
  { id: "midday", timeLabel: "12:30 PM" },
  { id: "evening", timeLabel: "6:00 PM" },
];

export const PottyBreakScheduleRow = React.forwardRef<HTMLDivElement, PottyBreakScheduleRowProps>(
  function PottyBreakScheduleRow(
    { className, petName = "Sample Dog", breaks = DEFAULT_BREAKS, onSkip, ...props },
    ref
  ) {
    const [skipped, setSkipped] = React.useState<string[]>([]);

    const toggleSkip = (id: string) => {
      setSkipped((cur) =>
        cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]
      );
      onSkip?.(id);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">{petName}'s break times</p>
        <ul className="mt-2 space-y-1.5">
          {breaks.map((b) => {
            const off = skipped.includes(b.id);
            return (
              <li key={b.id} className="flex items-center justify-between gap-2 text-xs">
                <span
                  className={cn(
                    "tabular-nums",
                    off ? "text-muted-foreground line-through" : "text-foreground"
                  )}
                >
                  {b.timeLabel}
                </span>
                <button
                  type="button"
                  aria-pressed={off}
                  onClick={() => toggleSkip(b.id)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                    off
                      ? "border-warning/40 bg-warning/10 text-warning"
                      : "border-border bg-transparent text-muted-foreground hover:bg-muted"
                  )}
                >
                  {off ? "Skipped today" : "Skip today"}
                </button>
              </li>
            );
          })}
        </ul>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {skipped.length > 0
            ? `${skipped.length} ${skipped.length === 1 ? "break" : "breaks"} off today; your walker is told.`
            : "All breaks on. Skip one and the walker is told at once."}
        </p>
      </div>
    );
  }
);

export default PottyBreakScheduleRow;
