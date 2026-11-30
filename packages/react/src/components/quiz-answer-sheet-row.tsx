"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Sheet's in; the host marks at the break. */
export interface QuizAnswerSheetRowProps extends React.HTMLAttributes<HTMLDivElement> {
  host?: string;
  note?: string;
}

export const QuizAnswerSheetRow = React.forwardRef<HTMLDivElement, QuizAnswerSheetRowProps>(
  function QuizAnswerSheetRow(
    {
      className,
      host = "Sheila",
      note = "marking happens at the break, scores read out after",
      ...props
    },
    ref
  ) {
    const [handed, setHanded] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Answer sheet</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            hand it to the bar
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          When the round ends, the sheet goes to {host} at the bar: {note}.
        </p>
        <button
          type="button"
          aria-pressed={handed}
          onClick={() => setHanded((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            handed ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {handed ? "Sheet's in" : "Hand our sheet in"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {handed
            ? "Noted. Crossed-out answers count if they're readable - house rule."
            : "Team name at the top, legible scribble below. That's all she asks."}
        </p>
      </div>
    );
  }
);

export default QuizAnswerSheetRow;
