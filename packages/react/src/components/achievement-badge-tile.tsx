"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AchievementBadgeTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  description?: string;
  unlocked?: boolean;
  progressDone?: number;
  progressTotal?: number;
  unlockedAt?: string;
}

/** Achievement badge tile: icon, name and unlock state or progress for learning paths. */
export const AchievementBadgeTile = React.forwardRef<HTMLDivElement, AchievementBadgeTileProps>(function AchievementBadgeTile(
  {
    className,
    name = "Loop Legend",
    description = "Finish every loop exercise without a hint",
    unlocked = false,
    progressDone = 7,
    progressTotal = 10,
    unlockedAt = "Nov 24",
    ...props
  },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-[170px] rounded-xl border p-3 text-center",
        unlocked ? "border-warning/50 bg-warning/5" : "border-border bg-card",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "mx-auto flex size-11 items-center justify-center rounded-full",
          unlocked ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground"
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="size-5 fill-current">
          <path d="M5 3h14v2h3v4a5 5 0 01-5 5h-.42A6 6 0 0113 17.92V20h4v2H7v-2h4v-2.08A6 6 0 017.42 14H7a5 5 0 01-5-5V5h3V3z" />
        </svg>
      </span>
      <p className="mt-2 break-words text-sm font-semibold text-foreground">{name}</p>
      <p className="mt-0.5 break-words text-[11px] leading-snug text-muted-foreground">{description}</p>
      {unlocked ? (
        <p className="mt-1.5 break-words text-[11px] font-medium text-warning">Unlocked {unlockedAt}</p>
      ) : (
        <p className="mt-1.5 text-[11px] tabular-nums text-muted-foreground">
          <span className="font-semibold text-foreground">{progressDone}</span>/{progressTotal}
        </p>
      )}
    </div>
  );
});
