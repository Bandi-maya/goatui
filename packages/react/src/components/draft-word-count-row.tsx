"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Long enough to be worth the open, short enough to finish. */
export interface DraftWordCountRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  draftLabel?: string;
  startWords?: number;
  targetWords?: number;
  sectionWords?: number;
  onChange?: (words: number) => void;
}

export const DraftWordCountRow = React.forwardRef<HTMLDivElement, DraftWordCountRowProps>(
  function DraftWordCountRow(
    {
      className,
      draftLabel = "Issue 42: Sample title",
      startWords = 1240,
      targetWords = 1500,
      sectionWords = 260,
      onChange,
      ...props
    },
    ref
  ) {
    const [words, setWords] = React.useState(startWords);
    const pct = Math.min(100, Math.round((words / targetWords) * 100));
    const over = words > targetWords;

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
          <p className="text-sm font-medium text-foreground">{draftLabel}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
              over ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground"
            )}
          >
            {over ? "Over target" : "Draft"}
          </span>
        </div>
        <p role="status" aria-live="polite" className="mt-1 text-sm tabular-nums text-foreground">
          {words.toLocaleString()} of {targetWords.toLocaleString()} words
        </p>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Draft ${pct} percent of target`}
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className={cn("h-full rounded-full transition-[width] motion-reduce:transition-none", over ? "bg-warning" : "bg-primary")}
            style={{ width: `${pct}%` }}
          />
        </div>
        <button
          type="button"
          onClick={() => {
            const next = words + sectionWords;
            setWords(next);
            onChange?.(next);
          }}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
            Add a {sectionWords}-word section
        </button>
        <p className="mt-2 text-xs text-muted-foreground">
          {over ? "Trim before Friday. Readers finish short issues." : "On pace for Friday."}
        </p>
      </div>
    );
  }
);

export default DraftWordCountRow;
