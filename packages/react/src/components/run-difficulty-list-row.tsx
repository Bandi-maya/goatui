"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RunDifficulty = "green" | "blue" | "red" | "black";

export interface RunDifficultyListRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  difficulty?: RunDifficulty;
  lengthKm?: number;
  open?: boolean;
}

const DOT: Record<RunDifficulty, string> = {
  green: "bg-success",
  blue: "bg-primary",
  red: "bg-destructive",
  black: "bg-foreground",
};

/** Run difficulty list row: a run with its colour marker, length and open state. */
export const RunDifficultyListRow = React.forwardRef<HTMLDivElement, RunDifficultyListRowProps>(function RunDifficultyListRow(
  { className, name = "Cornice Chute", difficulty = "black", lengthKm = 1.8, open = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span role="img" aria-label={`${difficulty} run`} className={cn("h-3 w-3 shrink-0 rounded-full", DOT[difficulty])} />
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm font-medium", open ? "text-foreground" : "text-muted-foreground")}>{name}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{lengthKm} km</p>
      </div>
      <span className={cn("shrink-0 text-xs font-medium", open ? "text-success" : "text-destructive")}>{open ? "Open" : "Closed"}</span>
    </div>
  );
});
