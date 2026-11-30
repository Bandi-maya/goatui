"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface WorkoutSetLoggerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onSubmit"> {
  setNumber?: number;
  weight?: string;
  reps?: string;
  /** Placeholder units, e.g. "kg". */
  unit?: string;
  done?: boolean;
  onWeightChange?: (weight: string) => void;
  onRepsChange?: (reps: string) => void;
  onToggleDone?: (done: boolean) => void;
}

/** Workout set logger row: weight and reps inputs per set with a done toggle. */
export const WorkoutSetLoggerRow = React.forwardRef<HTMLDivElement, WorkoutSetLoggerRowProps>(function WorkoutSetLoggerRow(
  { className, setNumber, weight, reps, unit = "kg", done = false, onWeightChange, onRepsChange, onToggleDone, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-2 rounded-lg border border-border bg-card p-2 text-card-foreground", done && "opacity-70", className)} {...props}>
      <span className="w-8 shrink-0 text-center text-xs font-semibold tabular-nums text-muted-foreground">{setNumber != null ? `#${setNumber}` : "—"}</span>
      <label className="flex flex-1 items-center gap-1 rounded-md border border-border bg-background px-2 py-1">
        <input
          aria-label={`Set ${setNumber ?? ""} weight`}
          inputMode="decimal"
          value={weight}
          onChange={(e) => onWeightChange?.(e.target.value)}
          placeholder="0"
          className="w-full bg-transparent text-sm tabular-nums text-foreground outline-none placeholder:text-muted-foreground"
        />
        <span className="text-xs text-muted-foreground">{unit}</span>
      </label>
      <label className="flex flex-1 items-center gap-1 rounded-md border border-border bg-background px-2 py-1">
        <input
          aria-label={`Set ${setNumber ?? ""} reps`}
          inputMode="numeric"
          value={reps}
          onChange={(e) => onRepsChange?.(e.target.value)}
          placeholder="0"
          className="w-full bg-transparent text-sm tabular-nums text-foreground outline-none placeholder:text-muted-foreground"
        />
        <span className="text-xs text-muted-foreground">reps</span>
      </label>
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={`Mark set ${setNumber ?? ""} done`}
        onClick={() => onToggleDone?.(!done)}
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ease-out motion-reduce:transition-none",
          done ? "border-success bg-success text-success-foreground" : "border-border text-transparent",
          FOCUS_RING
        )}
      >
        <TickIcon size={12} />
      </button>
    </div>
  );
});
