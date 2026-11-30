"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon, XSmallIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface QuizOptionRowProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onSelect"> {
  letter?: string;
  text?: string;
  state?: "idle" | "selected" | "correct" | "wrong";
  onSelect?: () => void;
}

/** Quiz multiple choice option row: letter, answer text and result states. */
export const QuizOptionRow = React.forwardRef<HTMLButtonElement, QuizOptionRowProps>(function QuizOptionRow(
  { className, letter = "B", text = "el gato", state = "idle", onSelect, ...props }, ref
) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      aria-pressed={state === "selected"}
      disabled={state === "correct" || state === "wrong"}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 ease-out motion-reduce:transition-none",
        state === "correct" && "border-success/50 bg-success/5",
        state === "wrong" && "border-destructive/50 bg-destructive/5",
        state === "selected" && "border-primary bg-primary/5",
        state === "idle" && "border-border bg-card hover:bg-muted",
        FOCUS_RING, className
      )}
      {...props}
    >
      <span className={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold",
        state === "correct" ? "bg-success text-success-foreground" : state === "wrong" ? "bg-destructive text-destructive-foreground" : "bg-muted text-muted-foreground"
      )} aria-hidden="true">
        {state === "correct" ? <TickIcon size={11} /> : state === "wrong" ? <XSmallIcon size={10} /> : letter}
      </span>
      <span className="min-w-0 flex-1 break-words text-sm text-foreground">{text}</span>
      {state === "correct" && <span className="shrink-0 text-xs font-medium text-success">Correct</span>}
      {state === "wrong" && <span className="shrink-0 text-xs font-medium text-destructive">Wrong</span>}
    </button>
  );
});
