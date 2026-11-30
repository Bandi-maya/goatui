"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LearningStreakTileProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** Current streak in days. */
  days: number;
  /** Best streak, shown small. */
  best?: number;
  /** Last 7 days, oldest first; true = learned that day. */
  week?: boolean[];
  /** Weekday labels for the week dots, oldest first. */
  weekLabels?: string[];
}

const IconFlame = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2s1 3-1 6c-1.2 1.8-3 3-3 6a5 5 0 0 0 10 0c0-2-1-3.5-2-5-.3 1-1 2-2 2.5C14.5 8 14 4.5 12 2z" />
  </svg>
);

/** Learning streak tile: day count, flame glyph and the last seven days as dots. */
const LearningStreakTile = React.forwardRef<HTMLElement, LearningStreakTileProps>(
  ({ className, "aria-label": ariaLabel, days, best, week = [], weekLabels, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-xs px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-4 text-center">
          <span aria-hidden className={cn("inline-flex size-10 items-center justify-center rounded-full", days > 0 ? "bg-warning/10 text-warning" : "bg-muted text-muted-foreground")}>
            <IconFlame size={20} />
          </span>
          <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-foreground">
            {days} <span className="text-sm font-normal text-muted-foreground">day streak</span>
          </p>
          {best !== undefined && <p className="text-xs tabular-nums text-muted-foreground">Best {best} days</p>}
          {week.length > 0 && (
            <ul aria-label="Last 7 days" className="mt-3 flex justify-center gap-1.5">
              {week.map((on, i) => (
                <li
                  key={i}
                  title={weekLabels?.[i]}
                  aria-label={weekLabels?.[i] ? `${weekLabels[i]}: ${on ? "learned" : "missed"}` : undefined}
                  className={cn("size-6 rounded-full text-[10px] font-medium leading-6", on ? "bg-success/15 text-success" : "bg-muted text-muted-foreground/50")}
                >
                  {weekLabels?.[i]?.[0] ?? ""}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
);
LearningStreakTile.displayName = "LearningStreakTile";

export { LearningStreakTile };
