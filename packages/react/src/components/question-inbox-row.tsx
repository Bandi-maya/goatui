"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuestionInboxRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue"> {
  /** Student who asked. */
  student: string;
  /** Lesson the question was asked on. */
  lesson: string;
  /** The question text. */
  question: string;
  /** When it was asked, for example 2 hours ago. */
  asked: string;
  /** Controlled answered state. */
  answered?: boolean;
  /** Initial answered state when uncontrolled. */
  defaultAnswered?: boolean;
  /** Called when the answered state changes. */
  onAnsweredChange?: (answered: boolean) => void;
}

/** A student question inbox row. Student, lesson and time, the question, a state in words (Unanswered or Answered) and a toggle button. Unanswered questions have a heavy border. Controlled or uncontrolled. */
const QuestionInboxRow = React.forwardRef<HTMLDivElement, QuestionInboxRowProps>(({ student, lesson, question, asked, answered, defaultAnswered = false, onAnsweredChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultAnswered);
  const done = answered ?? inner;
  const flip = () => { const n = !done; if (answered === undefined) setInner(n); onAnsweredChange?.(n); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 transition-colors duration-150 ease-out", done ? "border-border" : "border-foreground", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="text-sm font-semibold text-foreground">{student}</p>
        <p role="status" className={cn("inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", done ? "border-border bg-muted text-foreground" : "border-foreground bg-foreground text-background")}>{done && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{done ? "Answered" : "Unanswered"}</p>
      </div>
      <p className="text-xs text-muted-foreground">{lesson}, {asked}</p>
      <p className="mt-1.5 break-words text-sm text-foreground">{question}</p>
      <button type="button" aria-pressed={done} onClick={flip} className="mt-2 min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{done ? "Answered, mark as open" : "Mark as answered"}</button>
    </div>
  );
});
QuestionInboxRow.displayName = "QuestionInboxRow";

export { QuestionInboxRow };
