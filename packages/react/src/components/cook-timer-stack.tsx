"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CookTimer { id: string; label: string; seconds: number }

export interface CookTimerStackProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onChange"> {
  timers: readonly CookTimer[];
  /** Called when a timer reaches zero. */
  onTimerEnd?: (id: string) => void;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Several kitchen timers running side by side. Each has a name, time left, a bar that drains, and Start, Pause or Reset. A finished timer says Done and the stack header counts how many are running. */
const CookTimerStack = React.forwardRef<HTMLUListElement, CookTimerStackProps>(({ timers, onTimerEnd, className, ...props }, ref) => {
  const [left, setLeft] = React.useState<Record<string, number>>(() => Object.fromEntries(timers.map((t) => [t.id, t.seconds])));
  const [run, setRun] = React.useState<Record<string, boolean>>({}), cb = React.useRef(onTimerEnd); cb.current = onTimerEnd;
  const anyRun = Object.values(run).some(Boolean);
  React.useEffect(() => {
    if (!anyRun) return;
    const t = setInterval(() => setLeft((l) => { const n = { ...l }; for (const k of Object.keys(run)) if (run[k] && n[k] > 0) n[k] -= 1; return n; }), 1000);
    return () => clearInterval(t);
  }, [anyRun, run]);
  React.useEffect(() => {
    const ended = Object.keys(run).filter((k) => run[k] && left[k] === 0);
    if (ended.length) { setRun((r) => { const n = { ...r }; ended.forEach((k) => { n[k] = false; }); return n; }); ended.forEach((k) => cb.current?.(k)); }
  }, [left, run]);
  const running = Object.values(run).filter(Boolean).length;
  return (
    <ul ref={ref} aria-label="Kitchen timers" className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <li className="mb-1 flex items-baseline justify-between text-sm"><span className="font-semibold text-foreground">Timers</span><span className="text-xs text-muted-foreground" aria-live="polite">{running} running</span></li>
      {timers.map((t) => {
        const l = left[t.id] ?? t.seconds, isRun = !!run[t.id], done = l === 0, started = l < t.seconds;
        return (
          <li key={t.id} className="border-t border-border py-2 first:border-t-0">
            <div className="flex items-center gap-2">
              <span className="min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{t.label}</span>
              <span role="timer" aria-label={`${t.label} time left`} className="w-14 shrink-0 text-right text-sm font-semibold tabular-nums text-foreground">{done ? "Done" : mmss(l)}</span>
              {!done && <button type="button" onClick={() => setRun({ ...run, [t.id]: !isRun })} aria-label={`${isRun ? "Pause" : started ? "Resume" : "Start"} ${t.label}`} className={cn("min-h-10 w-16 shrink-0 rounded-md border-2 border-foreground text-sm font-semibold text-foreground", focus)}>{isRun ? "Pause" : started ? "Resume" : "Start"}</button>}
              {(started || done) && <button type="button" onClick={() => { setRun({ ...run, [t.id]: false }); setLeft({ ...left, [t.id]: t.seconds }); }} aria-label={`Reset ${t.label}`} className={cn("min-h-10 shrink-0 rounded-md px-1 text-sm text-foreground underline underline-offset-2", focus)}>Reset</button>}
            </div>
            <div aria-hidden className="mt-1.5 h-1.5 overflow-hidden rounded-sm border border-foreground"><div className="h-full bg-foreground" style={{ width: `${(l / t.seconds) * 100}%` }} /></div>
          </li>
        );
      })}
    </ul>
  );
});
CookTimerStack.displayName = "CookTimerStack";

export { CookTimerStack };
