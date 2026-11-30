"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LessonStepCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  step?: number;
  totalSteps?: number;
  title?: string;
  explanation?: string;
  code?: string;
  language?: string;
}

/** Lesson step card: numbered step with explanation and an embedded code snippet block. */
export const LessonStepCard = React.forwardRef<HTMLElement, LessonStepCardProps>(function LessonStepCard(
  {
    className,
    step = 3,
    totalSteps = 8,
    title = "Loop over the array",
    explanation = "Use for...of to visit each item once. The loop body runs for every element, in order.",
    code = "for (const badge of badges) {\n  if (!badge.earned) showHint(badge);\n}",
    language = "ts",
    ...props
  },
  ref
) {
  return (
    <article ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{title}</p>
        <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium tabular-nums text-primary">
          Step {step} of {totalSteps}
        </span>
      </div>
      <p className="mt-1.5 break-words text-xs leading-relaxed text-muted-foreground">{explanation}</p>
      <div className="mt-3 rounded-lg border border-border bg-muted/60">
        <p className="border-b border-border px-3 py-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{language}</p>
        <pre className="whitespace-pre-wrap break-words px-3 py-2 font-mono text-xs leading-relaxed text-foreground"><code>{code}</code></pre>
      </div>
    </article>
  );
});
