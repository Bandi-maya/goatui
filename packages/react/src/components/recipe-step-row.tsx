"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecipeStepRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange" | "defaultValue"> {
  /** Step number, from 1. */
  step: number;
  text: string;
  /** Adds a timer for this step. */
  seconds?: number;
  done?: boolean;
  defaultDone?: boolean;
  onDoneChange?: (done: boolean) => void;
  /** Called when the timer reaches zero. */
  onTimerEnd?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** A numbered recipe step with a done checkbox and an optional timer. The timer says Start, Pause, Resume and Time is up in words, shows the time left, and a finished timer stays marked until reset. */
const RecipeStepRow = React.forwardRef<HTMLLIElement, RecipeStepRowProps>(({ step, text, seconds, done, defaultDone = false, onDoneChange, onTimerEnd, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultDone), isDone = done ?? inner, [left, setLeft] = React.useState(seconds ?? 0), [run, setRun] = React.useState(false);
  const cb = React.useRef(onTimerEnd); cb.current = onTimerEnd;
  React.useEffect(() => { setLeft(seconds ?? 0); setRun(false); }, [seconds]);
  React.useEffect(() => {
    if (!run) return;
    const t = setInterval(() => setLeft((l) => (l > 0 ? l - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [run]);
  const finished = seconds !== undefined && left === 0;
  React.useEffect(() => { if (run && left === 0) { setRun(false); cb.current?.(); } }, [left, run]);
  return (
    <li ref={ref} className={cn("flex w-full max-w-md items-start gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
      <label className="flex min-h-11 cursor-pointer items-start gap-3">
        <input type="checkbox" checked={isDone} onChange={() => { setInner(!isDone); onDoneChange?.(!isDone); }} className="peer sr-only" aria-label={`Step ${step} done`} />
        <span aria-hidden className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-sm font-semibold tabular-nums peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{isDone ? <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : step}</span>
      </label>
      <div className="min-w-0 flex-1">
        <p className={cn("pt-1 text-sm", isDone ? "text-muted-foreground line-through" : "text-foreground")}>{text}</p>
        {seconds !== undefined && (
          <div className="mt-2 flex items-center gap-2">
            <span role="timer" aria-label="Step timer" className={cn("min-w-14 rounded-md border-2 px-2 py-1 text-center text-sm font-semibold tabular-nums", finished ? "border-foreground bg-foreground text-background" : "border-border text-foreground")}>{finished ? "Time is up" : mmss(left)}</span>
            {!finished && <button type="button" onClick={() => setRun(!run)} className={cn("min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", focus)}>{run ? "Pause" : left < seconds ? "Resume" : "Start"}</button>}
            {(run || left < seconds) && <button type="button" onClick={() => { setRun(false); setLeft(seconds); }} className={cn("min-h-10 rounded-md px-2 text-sm text-foreground underline underline-offset-2", focus)}>Reset</button>}
          </div>
        )}
      </div>
    </li>
  );
});
RecipeStepRow.displayName = "RecipeStepRow";

export { RecipeStepRow };
