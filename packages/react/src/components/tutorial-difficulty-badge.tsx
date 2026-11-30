"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TutorialDifficultyBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  level?: "beginner" | "intermediate" | "advanced";
  minutes?: number;
}

const TONE = {
  beginner: "bg-success/10 text-success",
  intermediate: "bg-warning/10 text-warning",
  advanced: "bg-destructive/10 text-destructive",
} as const;

/** Tutorial difficulty badge: skill level dots plus time. */
export const TutorialDifficultyBadge = React.forwardRef<HTMLSpanElement, TutorialDifficultyBadgeProps>(function TutorialDifficultyBadge(
  { className, level = "intermediate", minutes = 45, ...props }, ref
) {
  const dots = level === "beginner" ? 1 : level === "intermediate" ? 2 : 3;
  return (
    <span ref={ref} className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize", TONE[level], className)} {...props}>
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((d) => (
          <span key={d} className={cn("size-1.5 rounded-full", d <= dots ? "bg-current" : "bg-current opacity-25")} />
        ))}
      </span>
      {level}
      <span className="tabular-nums opacity-75">&middot; {minutes} min</span>
      <span className="sr-only">tutorial</span>
    </span>
  );
});
