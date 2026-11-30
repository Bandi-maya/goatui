"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeeklyScaleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Scale name, for example D major, two octaves. */
  scale: string;
  /** Target tempo. */
  goalBpm: number;
  /** Practised flags for Monday to Sunday. */
  days?: readonly boolean[];
  defaultDays?: readonly boolean[];
  onDaysChange?: (days: boolean[]) => void;
}

const D = ["M", "T", "W", "T", "F", "S", "S"];
const N = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** A scale of the week row. The scale and target tempo, seven day buttons (a tick when practised) and a count in words (Played on 4 of 7 days). Controlled or uncontrolled. */
const WeeklyScaleRow = React.forwardRef<HTMLDivElement, WeeklyScaleRowProps>(({ scale, goalBpm, days, defaultDays = [false, false, false, false, false, false, false], onDaysChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<boolean[]>([...defaultDays]);
  const v = days ?? inner;
  const flip = (i: number) => { const n = D.map((_, k) => (k === i ? !v[k] : !!v[k])); if (days === undefined) setInner(n); onDaysChange?.(n); };
  const count = v.filter(Boolean).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="break-words text-sm font-semibold text-foreground">{scale}</p>
        <p className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">Aim for {goalBpm} bpm</p>
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {D.map((d, i) => <button key={i} type="button" aria-pressed={!!v[i]} aria-label={N[i]} onClick={() => flip(i)} className={cn("flex min-h-10 flex-col items-center justify-center rounded-md border-2 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", v[i] ? "border-foreground bg-foreground text-background" : "border-dashed border-border text-foreground hover:bg-muted")}>{v[i] ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <span className="h-3" />}{d}</button>)}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{count === 0 ? "Not played yet this week" : `Played on ${count} of 7 days`}</p>
    </div>
  );
});
WeeklyScaleRow.displayName = "WeeklyScaleRow";

export { WeeklyScaleRow };
