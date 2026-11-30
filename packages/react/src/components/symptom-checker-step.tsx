"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SymptomOption {
  id: string;
  label: string;
  hint?: string;
}

export interface SymptomCheckerStepProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  /** 1-based step position. */
  step: number;
  totalSteps: number;
  question: string;
  options: SymptomOption[];
  /** Single-answer steps use radio behaviour; multi use checkboxes. */
  multi?: boolean;
  selected?: string[];
  defaultSelected?: string[];
  onSelectionChange?: (ids: string[]) => void;
  onNext?: () => void;
  onBack?: () => void;
  nextLabel?: string;
}

/** Symptom checker step: numbered progress, a question and selectable answer cards. */
const SymptomCheckerStep = React.forwardRef<HTMLElement, SymptomCheckerStepProps>(
  (
    { className, "aria-label": ariaLabel, step, totalSteps, question, options, multi = false, selected, defaultSelected, onSelectionChange, onNext, onBack, nextLabel = "Continue", ...props },
    ref
  ) => {
    const [inner, setInner] = React.useState<string[]>(defaultSelected ?? []);
    const current = selected ?? inner;
    const pick = (id: string) => {
      const next = multi ? (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]) : [id];
      if (selected === undefined) setInner(next);
      onSelectionChange?.(next);
    };
    const groupRole = multi ? "group" : "radiogroup";
    const itemRole = multi ? "checkbox" : "radio";
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
          <p className="text-xs font-medium tabular-nums text-muted-foreground" aria-live="polite">
            Step {step} of {totalSteps}
          </p>
          <div aria-hidden className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-[width] motion-reduce:transition-none" style={{ width: `${(step / totalSteps) * 100}%` }} />
          </div>
          <h2 className="mt-4 text-lg font-semibold tracking-tight text-foreground">{question}</h2>
          <div role={groupRole} aria-label={question} className="mt-4 space-y-2">
            {options.map((o) => {
              const on = current.includes(o.id);
              return (
                <button
                  key={o.id}
                  type="button"
                  role={itemRole}
                  aria-checked={on}
                  onClick={() => pick(o.id)}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    on ? "border-primary bg-primary/10" : "border-border hover:bg-muted/40"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "inline-flex size-4 shrink-0 items-center justify-center border",
                      multi ? "rounded" : "rounded-full",
                      on ? "border-primary bg-primary" : "border-muted-foreground/40"
                    )}
                  >
                    {on && <span className={cn("bg-primary-foreground", multi ? "size-2 rounded-sm" : "size-1.5 rounded-full")} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">{o.label}</span>
                    {o.hint && <span className="block truncate text-xs text-muted-foreground">{o.hint}</span>}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-5 flex gap-2">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-border text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Back
              </button>
            )}
            <button
              type="button"
              onClick={onNext}
              disabled={current.length === 0}
              className={cn(
                "inline-flex min-h-11 flex-1 items-center justify-center rounded-xl text-sm font-medium transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                current.length > 0 ? "bg-primary text-primary-foreground hover:opacity-90" : "cursor-not-allowed bg-muted text-muted-foreground"
              )}
            >
              {nextLabel}
            </button>
          </div>
        </div>
      </section>
    );
  }
);
SymptomCheckerStep.displayName = "SymptomCheckerStep";

export { SymptomCheckerStep };
