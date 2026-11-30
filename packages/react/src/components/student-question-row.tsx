"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudentQuestionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Student name. */
  student: string;
  /** The question. */
  question: string;
  /** Lesson it was asked on. */
  lesson: string;
  /** Time since asked, for example 2 h ago. */
  age: string;
  replies: number;
  /** True once the instructor has answered. */
  answered: boolean;
}

/** A student question thread row. The student initial, the question, the lesson and age, the reply count in words, and Answered with a tick or Needs answer with a dot ring. */
const StudentQuestionRow = React.forwardRef<HTMLDivElement, StudentQuestionRowProps>(({ student, question, lesson, age, replies, answered, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-wrap gap-x-3 gap-y-2 border-b border-border py-3", className)} {...props}>
    <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-sm font-semibold text-foreground">{student.charAt(0)}</span>
    <div className="min-w-0 flex-1 basis-48">
      <p className="text-sm text-foreground"><span className="font-semibold">{student}</span> <span className="text-xs text-muted-foreground">{age}</span></p>
      <p className="mt-0.5 text-sm text-foreground">{question}</p>
      <p className="mt-1 text-xs text-muted-foreground">On {lesson}, {replies === 0 ? "no replies" : replies === 1 ? "1 reply" : `${replies} replies`}</p>
    </div>
    <span className={cn("ml-12 inline-flex h-7 shrink-0 items-center gap-1 rounded-md border-2 px-2 text-xs font-semibold sm:ml-0", answered ? "border-border bg-muted text-foreground" : "border-dashed border-foreground text-foreground")}>
      <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{answered ? <path d="M4 10.5l4 4 8-9" /> : <circle cx="10" cy="10" r="4" />}</svg>{answered ? "Answered" : "Needs answer"}
    </span>
  </div>
));
StudentQuestionRow.displayName = "StudentQuestionRow";

export { StudentQuestionRow };
