"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ArrowLeftIcon, ArrowRightIcon } from "../lib/date-shared";

export interface SymptomStep {
  id: string;
  question: string;
  hint?: string;
  options: string[];
  /** Allow picking more than one option. */
  multi?: boolean;
}

export interface SymptomCheckerStepsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onComplete"> {
  title?: string;
  steps?: SymptomStep[];
  /** Called with step id -> chosen option labels when the last step is answered. */
  onComplete?: (answers: Record<string, string[]>) => void;
  onCancel?: () => void;
  disclaimer?: string;
}

/** Symptom checker: a stepped questionnaire with progress, option selection and back/next navigation. */
export const SymptomCheckerSteps = React.forwardRef<HTMLDivElement, SymptomCheckerStepsProps>(function SymptomCheckerSteps(
  { className, title = "Symptom check", steps = [], onComplete, onCancel, disclaimer, ...props }, ref
) {
  const [index, setIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string[]>>({});
  const step = steps[index];
  if (!step) return null;
  const picked = answers[step.id] ?? [];
  const isLast = index === steps.length - 1;

  const choose = (option: string) => {
    setAnswers((a) => {
      const cur = a[step.id] ?? [];
      const next = step.multi ? (cur.includes(option) ? cur.filter((o) => o !== option) : [...cur, option]) : [option];
      return { ...a, [step.id]: next };
    });
  };

  const next = () => {
    if (isLast) onComplete?.(answers);
    else setIndex((i) => Math.min(steps.length - 1, i + 1));
  };

  return (
    <div ref={ref} className={cn("w-full max-w-lg rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="text-xs tabular-nums text-muted-foreground">Step {index + 1} of {steps.length}</p>
      </div>
      <div aria-hidden className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((index + 1) / steps.length) * 100}%` }} />
      </div>
      <fieldset className="mt-4">
        <legend className="text-sm font-medium text-foreground">{step.question}</legend>
        {step.hint && <p className="mt-0.5 text-xs text-muted-foreground">{step.hint}</p>}
        <div className="mt-3 grid gap-2">
          {step.options.map((option) => {
            const on = picked.includes(option);
            return (
              <button
                key={option}
                type="button"
                aria-pressed={on}
                onClick={() => choose(option)}
                className={cn(
                  "min-h-10 rounded-lg border px-3 text-left text-sm font-medium transition-colors",
                  FOCUS_RING,
                  on ? "border-primary/60 bg-primary/10 text-foreground" : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-4 flex items-center justify-between gap-2">
        <div>
          {index === 0 && onCancel && (
            <button type="button" onClick={onCancel} className={cn("rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground", FOCUS_RING)}>Cancel</button>
          )}
          {index > 0 && (
            <button type="button" onClick={() => setIndex((i) => Math.max(0, i - 1))} className={cn("inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground", FOCUS_RING)}>
              <ArrowLeftIcon /> Back
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={next}
          disabled={picked.length === 0}
          className={cn("inline-flex min-h-10 items-center gap-1 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50", FOCUS_RING)}
        >
          {isLast ? "See result" : <>Next <ArrowRightIcon /></>}
        </button>
      </div>
      {disclaimer && <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">{disclaimer}</p>}
    </div>
  );
});
