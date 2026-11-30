"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LessonState = "done" | "current" | "todo" | "locked";

export interface LessonListRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** Lesson title. */
  lesson: string;
  /** Place in the course, from 1. */
  index: number;
  /** Length text, for example 8 min. */
  duration: string;
  kind?: "video" | "reading" | "quiz";
  state: LessonState;
  /** Percent watched, shown for the current lesson. */
  watched?: number;
}

const K = { video: "Video", reading: "Reading", quiz: "Quiz" } as const;
const S: Record<LessonState, string> = { done: "Done", current: "In progress", todo: "Not started", locked: "Locked" };

/** A course lesson row as one button. A number badge that becomes a tick when done or a lock when locked, the title, length and kind in words, and a state word. The current lesson has a heavy border and shows percent watched. Locked lessons are disabled. */
const LessonListRow = React.forwardRef<HTMLButtonElement, LessonListRowProps>(({ lesson, index, duration, kind = "video", state, watched, className, ...props }, ref) => (
  <button ref={ref} type="button" disabled={state === "locked"} aria-current={state === "current" ? "step" : undefined} className={cn("flex min-h-14 w-full items-center gap-3 rounded-md border-2 px-3 py-2 text-left transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed", state === "current" ? "border-foreground bg-card" : state === "locked" ? "border-dashed border-border text-muted-foreground" : "border-border bg-card hover:bg-muted", className)} {...props}>
    <span aria-hidden className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 text-sm font-semibold", state === "done" ? "border-foreground bg-foreground text-background" : "border-foreground")}>
      {state === "done" ? <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : state === "locked" ? <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="9" width="12" height="8" rx="1.5" /><path d="M7 9V6a3 3 0 016 0v3" /></svg> : index}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block truncate text-sm font-semibold text-foreground">{lesson}</span>
      <span className="block text-xs text-muted-foreground">{K[kind]}, {duration}{state === "current" && watched !== undefined ? `, ${Math.round(watched)}% watched` : ""}</span>
    </span>
    <span className="shrink-0 text-xs font-semibold text-foreground">{S[state]}</span>
  </button>
));
LessonListRow.displayName = "LessonListRow";

export { LessonListRow };
