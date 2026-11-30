"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface PlanQuizOption {
  id: string;
  label: string;
  description?: string;
}

export interface PlanQuizStepProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  "aria-label": string;
  /** 1-based position within the quiz. */
  step: number;
  totalSteps: number;
  question: string;
  options: PlanQuizOption[];
  selected?: string;
  defaultSelected?: string;
  onSelectedChange?: (id: string) => void;
  continueLabel?: string;
  onContinue?: (id: string) => void;
}

/** One step of a plan-recommendation quiz: progress bar, question, radio options, continue. */
const PlanQuizStep = React.forwardRef<HTMLElement, PlanQuizStepProps>(
  ({ className, "aria-label": ariaLabel, step, totalSteps, question, options, selected, defaultSelected, onSelectedChange, continueLabel = "Continue", onContinue, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSelected);
    const current = selected ?? inner;
    const idx = Math.max(0, options.findIndex((o) => o.id === current));
    const pick = (id: string) => {
      if (selected === undefined) setInner(id);
      onSelectedChange?.(id);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Question {step} of {totalSteps}</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted" aria-hidden>
            <div className="h-full rounded-full bg-primary transition-all motion-reduce:transition-none" style={{ width: `${(step / totalSteps) * 100}%` }} />
          </div>
          <h2 className="mt-5 text-lg font-semibold tracking-tight text-foreground sm:text-xl">{question}</h2>
          <div
            role="radiogroup"
            aria-label={question}
            className="mt-4 space-y-2"
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                e.preventDefault();
                pick(options[Math.min(options.length - 1, (idx === -1 ? 0 : idx + 1))].id);
              }
              if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                e.preventDefault();
                pick(options[Math.max(0, idx - 1)].id);
              }
            }}
          >
            {options.map((o) => {
              const active = o.id === current;
              return (
                <button
                  key={o.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active || (!current && o.id === options[0]?.id) ? 0 : -1}
                  onClick={() => pick(o.id)}
                  className={cn(
                    "flex min-h-11 w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "border-primary bg-card" : "border-border bg-card hover:bg-muted/40"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none",
                      active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"
                    )}
                  >
                    {active && <IconCheck size={12} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-foreground">{o.label}</span>
                    {o.description && <span className="mt-0.5 block text-xs text-muted-foreground">{o.description}</span>}
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            disabled={!current}
            onClick={() => current && onContinue?.(current)}
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {continueLabel}
          </button>
        </div>
      </section>
    );
  }
);
PlanQuizStep.displayName = "PlanQuizStep";

export { PlanQuizStep };
