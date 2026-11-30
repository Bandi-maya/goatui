"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChallengeDifficultyTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  difficulty?: "easy" | "medium" | "hard";
  solved?: number;
}

const TONE = {
  easy: "bg-success/10 text-success",
  medium: "bg-warning/10 text-warning",
  hard: "bg-destructive/10 text-destructive",
} as const;

/** Difficulty tag with solved count for code challenges. */
export const ChallengeDifficultyTag = React.forwardRef<HTMLSpanElement, ChallengeDifficultyTagProps>(function ChallengeDifficultyTag(
  { className, difficulty = "medium", solved = 1284, ...props }, ref
) {
  return (
    <span
      ref={ref}
      className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize", TONE[difficulty], className)}
      {...props}
    >
      {difficulty}
      <span className="normal-case tabular-nums opacity-75">· {solved.toLocaleString()} solved</span>
    </span>
  );
});
