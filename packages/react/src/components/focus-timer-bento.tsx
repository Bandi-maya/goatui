"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoPlayIcon, BentoPauseIcon } from "./bento-shared";

export interface FocusTimerBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Session length in seconds. Default 25 min. */
  sessionLength?: number;
  label?: string;
  /** Total session dots. Default 4. */
  totalSessions?: number;
  initialSessions?: number;
  sessionsHint?: string;
}

/** Pomodoro bento: circular countdown with start/pause/reset and session dots. */
const FocusTimerBento = React.forwardRef<HTMLElement, FocusTimerBentoProps>(
  ({ sessionLength = 25 * 60, label = "Deep work", totalSessions = 4, initialSessions = 1, sessionsHint, className, ...props }, ref) => {
    const [left, setLeft] = React.useState(sessionLength);
    const [running, setRunning] = React.useState(false);
    const [sessions, setSessions] = React.useState(initialSessions);
    React.useEffect(() => {
      if (!running) return;
      const id = setInterval(() => {
        setLeft((l) => {
          if (l <= 1) {
            setRunning(false);
            setSessions((s) => Math.min(totalSessions, s + 1));
            return sessionLength;
          }
          return l - 1;
        });
      }, 1000);
      return () => clearInterval(id);
    }, [running, sessionLength, totalSessions]);
    const mm = String(Math.floor(left / 60)).padStart(2, "0");
    const ss = String(left % 60).padStart(2, "0");
    const R = 34;
    const C = 2 * Math.PI * R;
    const frac = 1 - left / sessionLength;
    return (
      <section ref={ref} className={cn("w-full max-w-2xl select-none", className)} aria-label="Focus timer" {...props}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[auto_1fr]">
          <div className={cn(BENTO_TILE, "flex items-center gap-4 p-4")}>
            <span className="relative flex h-20 w-20 items-center justify-center" role="timer" aria-label={`${mm}:${ss} remaining`}>
              <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="40" cy="40" r={R} fill="none" strokeWidth={6} className="stroke-muted" />
                <circle
                  cx="40" cy="40" r={R} fill="none" strokeWidth={6} strokeLinecap="round"
                  className="stroke-primary transition-[stroke-dashoffset] duration-1000 ease-linear"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - frac)}
                />
              </svg>
              <span className="text-lg font-bold tabular-nums text-foreground">{mm}:{ss}</span>
            </span>
            <span className="flex flex-col gap-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
              <span className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95"
                  aria-label={running ? "Pause timer" : "Start timer"}
                >
                  {running ? <BentoPauseIcon size={13} /> : <BentoPlayIcon size={13} />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setLeft(sessionLength);
                  }}
                  className="flex h-8 items-center justify-center rounded-full border border-border bg-card px-3 text-[10px] font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  Reset
                </button>
              </span>
            </span>
          </div>
          <div className={cn(BENTO_TILE, "flex flex-col justify-center gap-1.5 p-4")}>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Today&rsquo;s sessions</span>
            <span className="flex gap-1.5" aria-label={`${sessions} of ${totalSessions} sessions done`}>
              {Array.from({ length: totalSessions }).map((_, i) => (
                <span key={i} className={cn("h-2.5 w-6 rounded-full", i < sessions ? "bg-primary" : "bg-muted")} />
              ))}
            </span>
            <span className="text-[11px] text-muted-foreground">{sessionsHint ?? `${sessions} of ${totalSessions} done · long break at ${totalSessions}`}</span>
          </div>
        </div>
      </section>
    );
  }
);
FocusTimerBento.displayName = "FocusTimerBento";

export { FocusTimerBento };
