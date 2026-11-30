"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface WeakTopicRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "title"> {
  topic?: string;
  subject?: string;
  accuracyPct?: number;
  questions?: number;
  onRevise?: () => void;
}

/** Weak topic list row: low-accuracy topic with a revise action. */
export const WeakTopicRow = React.forwardRef<HTMLDivElement, WeakTopicRowProps>(function WeakTopicRow(
  {
    className,
    topic = "Integration by parts",
    subject = "Maths",
    accuracyPct = 34,
    questions = 29,
    onRevise,
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{topic} <span className="font-normal text-muted-foreground">· {subject}</span></p>
        <p className="break-words text-xs text-muted-foreground">
          <span className="font-medium tabular-nums text-destructive">{accuracyPct}%</span> over {questions} questions
        </p>
      </div>
      <button
        type="button"
        onClick={onRevise}
        className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/15", FOCUS_RING)}
      >
        Revise now
      </button>
    </div>
  );
});
