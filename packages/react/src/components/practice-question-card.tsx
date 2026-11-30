"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PracticeQuestionCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  question: string;
  /** Category, for example Behavioural. */
  category: string;
  /** Seconds left. The parent keeps the clock. */
  remaining: number;
  /** Seconds allowed. */
  allowed: number;
  running: boolean;
  /** Position text, for example 2 of 8. */
  position?: string;
  onStart?: () => void;
  onPause?: () => void;
  onNext?: () => void;
}

const mmss = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, "0")}`;
const B = "min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A practice question card with a timer. The category and place, the question large, the time left as m:ss with a bar, and a word for the state (Ready, Running, Paused, Time is up). Start or Pause and Next question buttons. */
const PracticeQuestionCard = React.forwardRef<HTMLDivElement, PracticeQuestionCardProps>(({ question, category, remaining, allowed, running, position, onStart, onPause, onNext, className, ...props }, ref) => {
  const up = remaining <= 0, fresh = remaining >= allowed && !running, state = up ? "Time is up" : running ? "Running" : fresh ? "Ready" : "Paused";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", up && "border-2 border-dashed border-foreground", className)} {...props}>
      <p className="flex justify-between text-xs font-semibold text-muted-foreground"><span>{category}</span>{position && <span>{position}</span>}</p>
      <p className="mt-2 text-lg font-semibold leading-snug text-foreground">{question}</p>
      <div className="mt-3 flex items-baseline justify-between"><p role="timer" aria-label="Time left" className="text-2xl font-semibold tabular-nums text-foreground">{mmss(remaining)}</p><p className="text-xs font-semibold text-foreground">{up && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{state}</p></div>
      <div aria-hidden className="mt-1 h-2 rounded-sm border border-foreground"><div className="h-full bg-foreground" style={{ width: `${Math.max(0, Math.min(100, (remaining / Math.max(1, allowed)) * 100))}%` }} /></div>
      <div className="mt-3 flex gap-2"><button type="button" onClick={running ? onPause : onStart} disabled={up} className={cn(B, "bg-foreground text-background disabled:border-border disabled:bg-transparent disabled:text-muted-foreground")}>{running ? "Pause" : fresh ? "Start" : "Resume"}</button><button type="button" onClick={onNext} className={cn(B, "text-foreground")}>Next question</button></div>
    </div>
  );
});
PracticeQuestionCard.displayName = "PracticeQuestionCard";

export { PracticeQuestionCard };
