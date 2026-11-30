"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AnswerChoice { id: string; label: string }
export interface AnswerChoiceGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  question?: string;
  choices: readonly AnswerChoice[];
  correctId: string;
  /** Message after a right answer. */
  praise?: string;
  /** Message after a wrong answer. */
  retry?: string;
  onResult?: (choiceId: string, correct: boolean) => void;
}

/** Big answer buttons for kids. A wrong pick is marked and the child tries again, a right pick locks with a tick word and praise. Feedback is text plus a mark, not colour alone. */
const AnswerChoiceGroup = React.forwardRef<HTMLDivElement, AnswerChoiceGroupProps>(({ question, choices, correctId, praise = "Great job!", retry = "Not quite. Try again!", onResult, className, ...props }, ref) => {
  const [wrong, setWrong] = React.useState<readonly string[]>([]), [right, setRight] = React.useState(false), [last, setLast] = React.useState<string | null>(null);
  const pick = (id: string) => { if (right || wrong.includes(id)) return; setLast(id); if (id === correctId) setRight(true); else setWrong((w) => [...w, id]); onResult?.(id, id === correctId); };
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      {question && <p className="mb-2 text-xl font-semibold text-foreground">{question}</p>}
      <ul className="grid gap-2">{choices.map((c) => { const bad = wrong.includes(c.id), ok = right && c.id === correctId; return (
        <li key={c.id}><button type="button" disabled={right || bad} aria-label={`${c.label}${ok ? ", correct" : bad ? ", not correct" : ""}`} onClick={() => pick(c.id)} className={cn("flex min-h-14 w-full items-center gap-3 rounded-md border-2 px-4 text-left text-lg transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", ok ? "border-primary bg-primary text-primary-foreground" : bad ? "border-dashed border-muted-foreground bg-muted text-muted-foreground line-through" : "border-border bg-card text-foreground hover:bg-muted/50")}>
          <span aria-hidden className="w-5 text-center font-semibold">{ok ? "✓" : bad ? "×" : ""}</span><span className="flex-1">{c.label}</span></button></li>); })}</ul>
      <p role="status" className="mt-2 min-h-6 text-base font-medium text-foreground">{right ? praise : last && wrong.includes(last) ? retry : ""}</p>
    </div>
  );
});
AnswerChoiceGroup.displayName = "AnswerChoiceGroup";

export { AnswerChoiceGroup };
