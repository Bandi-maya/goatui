"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PracticeTimerRowProps extends Base {
  /** What is being practiced. */
  focus: string;
  /** Elapsed seconds. The app runs the clock. */
  seconds: number;
  running: boolean;
  onToggle: () => void;
}

const clock = (s: number) => { const t = Math.max(0, Math.floor(s)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };

/** Practice session timer row. The elapsed time is passed in. */
export const PracticeTimerRow = React.forwardRef<HTMLDivElement, PracticeTimerRowProps>(({ focus, seconds, running, onToggle, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? focus}</p>
      <p className="m-0 text-xs text-muted-foreground">{running ? "Practicing" : "Paused"}</p>
    </div>
    <p className="m-0 shrink-0 text-xl font-bold tabular-nums text-foreground" role="timer" aria-label={`Elapsed ${clock(seconds)}`}>{clock(seconds)}</p>
    <button type="button" onClick={onToggle} aria-label={running ? "Pause practice" : "Start practice"} className="h-9 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{running ? "Pause" : "Start"}</button>
  </div>
));
PracticeTimerRow.displayName = "PracticeTimerRow";
