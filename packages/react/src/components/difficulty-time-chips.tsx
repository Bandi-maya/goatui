"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type ProjectDifficulty = "easy" | "medium" | "hard";
export interface DifficultyTimeChipsProps extends Base {
  difficulty: ProjectDifficulty;
  /** Total hands-on minutes. */
  minutes: number;
}

const DIFF: Record<ProjectDifficulty, string> = { easy: "Easy", medium: "Medium", hard: "Hard" };
const dur = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

/** Difficulty and time chips. Both are written as words. */
export const DifficultyTimeChips = React.forwardRef<HTMLDivElement, DifficultyTimeChipsProps>(({ difficulty, minutes, className, label, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label ?? "Difficulty and time"} className={cn("flex flex-wrap items-center gap-2", className)} {...props}>
    <span className="inline-flex h-7 items-center rounded-full bg-muted px-3 text-xs font-semibold text-foreground">Difficulty: {DIFF[difficulty]}</span>
    <span className="inline-flex h-7 items-center rounded-full bg-muted px-3 text-xs font-semibold tabular-nums text-foreground">Time: {dur(minutes)}</span>
  </div>
));
DifficultyTimeChips.displayName = "DifficultyTimeChips";
