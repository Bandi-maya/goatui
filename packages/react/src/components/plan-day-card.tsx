"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PlanDayState = "today" | "done" | "upcoming" | "rest" | "missed";
export interface PlanExercise { id: string; name: string; sets: string }

export interface PlanDayCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  day: string;
  /** Session name, for example Push. Ignored for rest days. */
  focus?: string;
  state: PlanDayState;
  exercises?: readonly PlanExercise[];
  minutes?: number;
  onStart?: () => void;
}

const WORDS: Record<PlanDayState, string> = { today: "Today", done: "Done", upcoming: "Upcoming", rest: "Rest day", missed: "Missed" };
const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** One day of a workout plan. The state is a word with a mark: filled tick for done, ring for today, dash for rest, cross for missed. Today has a heavy border and a Start button. */
const PlanDayCard = React.forwardRef<HTMLElement, PlanDayCardProps>(({ day, focus, state, exercises = [], minutes, onStart, className, ...props }, ref) => (
  <article ref={ref} aria-label={`${day}, ${state === "rest" ? "rest day" : focus}, ${WORDS[state].toLowerCase()}`} className={cn("w-full max-w-xs rounded-md border bg-card p-3", state === "today" ? "border-2 border-foreground" : "border-border", state === "rest" && "border-dashed", className)} {...props}>
    <div className="flex items-center gap-2">
      <p className="flex-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{day}</p>
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">
        <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill={state === "done" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {state === "done" ? <><circle cx="10" cy="10" r="8" /><path d="M6 10.5l3 3 5-6" className="stroke-background" /></> : state === "today" ? <circle cx="10" cy="10" r="6.5" /> : state === "rest" ? <path d="M5 10h10" /> : state === "missed" ? <path d="M5 5l10 10M15 5L5 15" /> : <circle cx="10" cy="10" r="2" />}
        </svg>
        {WORDS[state]}
      </span>
    </div>
    {state === "rest" ? <p className="mt-2 text-sm text-muted-foreground">Recovery. Walk or stretch if you like.</p> : (
      <>
        <p className="mt-1 text-base font-semibold text-foreground">{focus}{minutes ? <span className="ml-2 text-xs font-normal text-muted-foreground">{minutes} min</span> : null}</p>
        {exercises.length > 0 && <ul className="mt-2 flex flex-col gap-1">{exercises.map((e) => <li key={e.id} className="flex justify-between gap-2 text-sm text-foreground"><span className="truncate">{e.name}</span><span className="shrink-0 tabular-nums text-muted-foreground">{e.sets}</span></li>)}</ul>}
        {state === "today" && onStart && <button type="button" onClick={onStart} className={cn("mt-3 min-h-11 w-full rounded-md border-2 border-foreground bg-foreground text-sm font-semibold text-background", ring)}>Start workout</button>}
      </>
    )}
  </article>
));
PlanDayCard.displayName = "PlanDayCard";

export { PlanDayCard };
