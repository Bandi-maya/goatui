"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Grading the copy's condition. */
export interface GrooveConditionGradeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const GrooveConditionGradeRow = React.forwardRef<HTMLDivElement, GrooveConditionGradeRowProps>(
  function GrooveConditionGradeRow(
    {
      className,
      options = ["Near mint","VG plus","Good"],
      initialOption = "VG plus",
      ...props
    },
    ref
  ) {
    const [option, setOption] = React.useState<string | null>(initialOption);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Condition</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            honest grades
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A record is graded by what you hear, not what you hope.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={option === o}
              onClick={() => setOption(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                option === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {option !== null
            ? option + ": " + (option === "Near mint" ? "played twice and filed; the sleeve still smells of the shop it came from." : 
              option === "VG plus" ? "light marks, plays clean; the working collector's grade." :
              "crackle between the songs; priced accordingly and proud of it.")
            : "Pick a grade; we play-grade everything over a fiver."}
        </p>
      </div>
    );
  }
);

export default GrooveConditionGradeRow;
