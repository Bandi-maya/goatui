"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { CheckIcon, XIcon } from "../lib/icons";

export interface QuizChoiceWorker { id: string; label: string }

export interface QuizQuestionCardPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  question: string;
  choices: readonly QuizChoiceWorker[];
  /** Id of the right choice. */
  answerId: string;
  /** Shown after answering. */
  explanation?: string;
  /** Selected choice id. Controlled. */
  value?: string | null;
  defaultValue?: string | null;
  onAnswer?: (choiceId: string, correct: boolean) => void;
  /** "Question 2 of 10". */
  progressLabel?: string;
}

/** One multiple-choice question. Pressing a choice locks the card, marks right and wrong, and reveals the explanation. */
const QuizQuestionCardWorker = React.forwardRef<HTMLDivElement, QuizQuestionCardPropsWorker>(({ question, choices, answerId, explanation, value, defaultValue = null, onAnswer, progressLabel, className, ...props }, ref) => {
  const [picked, setPicked] = useControllable<string | null>(value, defaultValue, undefined);
  const done = picked != null;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      {progressLabel && <p className="text-xs tabular-nums text-muted-foreground">{progressLabel}</p>}
      <p className="mt-1 text-base font-medium text-foreground">{question}</p>
      <ul role="radiogroup" aria-label={question} className="mt-3 flex flex-col gap-2">
        {choices.map((c) => {
          const right = done && c.id === answerId, wrong = done && picked === c.id && c.id !== answerId;
          return (
            <li key={c.id}>
              <button type="button" role="radio" aria-checked={picked === c.id} disabled={done} onClick={() => { setPicked(c.id); onAnswer?.(c.id, c.id === answerId); }} className={cn("flex min-h-11 w-full items-center gap-3 rounded-md border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default", right ? "border-primary bg-muted text-foreground" : wrong ? "border-destructive text-foreground" : "border-border text-foreground hover:bg-muted/60", done && !right && !wrong && "opacity-60")}>
                <span className="flex-1">{c.label}</span>
                {right && <CheckIcon className="h-4 w-4" />}
                {wrong && <XIcon className="h-4 w-4" />}
                {right && <span className="sr-only">Correct</span>}{wrong && <span className="sr-only">Incorrect</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {done && explanation && <p role="status" className="mt-3 rounded-md bg-muted p-3 text-sm text-foreground">{explanation}</p>}
    </div>
  );
});
QuizQuestionCardWorker.displayName = "QuizQuestionCardWorker";

export { QuizQuestionCardWorker };
