"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RestTimerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rest length in seconds. */
  seconds: number;
  /** Change to restart, for example the set number. */
  resetKey?: string | number;
  /** Start running on mount or on reset. */
  autoStart?: boolean;
  onDone?: () => void;
}

/** A rest countdown shown as a ring, with Pause, plus 15 and minus 15 buttons and Skip. Calls onDone once at zero. */
const RestTimer = React.forwardRef<HTMLDivElement, RestTimerProps>(({ seconds, resetKey, autoStart = true, onDone, className, ...props }, ref) => {
  const [left, setLeft] = React.useState(seconds), [run, setRun] = React.useState(autoStart), [total, setTotal] = React.useState(seconds);
  const fired = React.useRef(false), cb = React.useRef(onDone); cb.current = onDone;
  React.useEffect(() => { setLeft(seconds); setTotal(seconds); setRun(autoStart); fired.current = false; }, [seconds, resetKey, autoStart]);
  React.useEffect(() => { if (!run || left <= 0) return; const t = setTimeout(() => setLeft((l) => l - 1), 1000); return () => clearTimeout(t); }, [run, left]);
  React.useEffect(() => { if (left <= 0 && !fired.current) { fired.current = true; setRun(false); cb.current?.(); } }, [left]);
  const adj = (d: number) => { setLeft((l) => Math.max(l + d, 0)); setTotal((t) => Math.max(t, left + d)); fired.current = false; };
  const R = 44, C = 2 * Math.PI * R, share = total ? Math.max(left, 0) / total : 0;
  const btn = "h-10 rounded-md border border-border px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("inline-flex flex-col items-center gap-3 rounded-md border border-border bg-card p-4", className)} {...props}>
      <div role="timer" aria-label={`Rest, ${left} seconds left`} className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" aria-hidden className="h-full w-full -rotate-90"><circle cx="50" cy="50" r={R} fill="none" strokeWidth="6" className="stroke-muted" /><circle cx="50" cy="50" r={R} fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-primary transition-[stroke-dashoffset] duration-1000 ease-linear motion-reduce:transition-none" strokeDasharray={C} strokeDashoffset={C * (1 - share)} /></svg>
        <span aria-hidden className="absolute inset-0 flex items-center justify-center text-2xl font-semibold tabular-nums text-foreground">{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</span>
      </div>
      <div className="flex gap-2"><button type="button" onClick={() => adj(-15)} className={btn}>-15s</button><button type="button" onClick={() => setRun((r) => !r)} disabled={left <= 0} className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">{run ? "Pause" : "Start"}</button><button type="button" onClick={() => adj(15)} className={btn}>+15s</button></div>
      <button type="button" onClick={() => setLeft(0)} className="text-xs text-muted-foreground underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Skip rest</button>
    </div>
  );
});
RestTimer.displayName = "RestTimer";

export { RestTimer };
