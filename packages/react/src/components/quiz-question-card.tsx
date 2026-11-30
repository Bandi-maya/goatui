"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconCross } from "../lib/sections";

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestionCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSubmit"> {
  "aria-label": string;
  /** e.g. "Question 3 of 10". */
  position?: string;
  question: string;
  options: QuizOption[];
  /** The correct option; revealed after answering. */
  answerId: string;
  /** Shown after answering. */
  explanation?: string;
  onAnswer?: (id: string, correct: boolean) => void;
}

/** Quiz question card: pick an answer, then see right/wrong with the explanation. */
const QuizQuestionCard = React.forwardRef<HTMLElement, QuizQuestionCardProps>(
  ({ className, "aria-label": ariaLabel, position, question, options, answerId, explanation, onAnswer, ...props }, ref) => {
    const [picked, setPicked] = React.useState<string | null>(null);
    const answered = picked !== null;
    const correct = picked === answerId;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-5">
            {position && <p className="text-xs font-medium tabular-nums text-muted-foreground">{position}</p>}
            <h2 className="mt-1 text-base font-semibold tracking-tight text-foreground">{question}</h2>
            <div className="mt-4 space-y-2">
              {options.map((o) => {
                const isPicked = picked === o.id;
                const isAnswer = answerId === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    disabled={answered}
                    aria-pressed={isPicked}
                    onClick={() => {
                      setPicked(o.id);
                      onAnswer?.(o.id, o.id === answerId);
                    }}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      !answered && "border-border text-foreground hover:bg-muted/40",
                      answered && isAnswer && "border-success bg-success/10 text-success",
                      answered && isPicked && !isAnswer && "border-destructive bg-destructive/10 text-destructive",
                      answered && !isPicked && !isAnswer && "border-border text-muted-foreground opacity-60"
                    )}
                  >
                    <span className="min-w-0 flex-1">{o.label}</span>
                    {answered && isAnswer && <IconCheck size={16} className="shrink-0" />}
                    {answered && isPicked && !isAnswer && <IconCross size={16} className="shrink-0" />}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div aria-live="polite" className="mt-4">
                <p className={cn("flex items-center gap-1.5 text-sm font-semibold", correct ? "text-success" : "text-destructive")}>
                  {correct ? <IconCheck size={16} /> : <IconCross size={16} />}
                  {correct ? "Correct" : "Not quite"}
                </p>
                {explanation && <p className="mt-1 text-sm text-muted-foreground">{explanation}</p>}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }
);
QuizQuestionCard.displayName = "QuizQuestionCard";

export { QuizQuestionCard };
