"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type HypnoStage = "awake" | "rem" | "light" | "deep";
export interface HypnoSpan { stage: HypnoStage; /** Minutes from falling asleep. */ start: number; end: number }

export interface SleepHypnogramProps extends React.HTMLAttributes<HTMLDivElement> {
  spans: readonly HypnoSpan[];
  /** Clock time at minute 0, for example 23:10. */
  startTime?: string;
}

const LANES: { id: HypnoStage; label: string }[] = [{ id: "awake", label: "Awake" }, { id: "rem", label: "REM" }, { id: "light", label: "Light" }, { id: "deep", label: "Deep" }];
const addMin = (t: string, m: number) => { const [h, mm] = t.split(":").map(Number); const x = (h * 60 + mm + Math.round(m)) % 1440; return `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`; };

/** A sleep timeline drawn as four lanes, one per stage, with a block in the lane for every stretch. Lanes are named on the left and a total in minutes per stage is written below, so stages never rely on colour. */
const SleepHypnogram = React.forwardRef<HTMLDivElement, SleepHypnogramProps>(({ spans, startTime, className, ...props }, ref) => {
  const total = Math.max(1, ...spans.map((s) => s.end)), sums = LANES.map((l) => ({ ...l, min: spans.filter((s) => s.stage === l.id).reduce((a, s) => a + (s.end - s.start), 0) }));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div role="img" aria-label={`Sleep stages over ${Math.round(total / 60 * 10) / 10} hours. ${sums.map((s) => `${s.label} ${s.min} minutes`).join(", ")}`} className="grid grid-cols-[3rem_1fr] gap-x-2">
        {LANES.map((l) => (
          <React.Fragment key={l.id}>
            <span className="flex h-7 items-center text-xs text-muted-foreground">{l.label}</span>
            <span className="relative h-7 border-b border-border">
              {spans.filter((s) => s.stage === l.id).map((s, i) => <span key={i} style={{ left: `${(s.start / total) * 100}%`, width: `${Math.max(0.8, ((s.end - s.start) / total) * 100)}%` }} className={cn("absolute inset-y-1 rounded-[3px]", l.id === "awake" ? "border-2 border-foreground bg-card" : l.id === "rem" ? "border-2 border-foreground bg-muted" : l.id === "light" ? "bg-foreground/45" : "bg-foreground")} />)}
            </span>
          </React.Fragment>
        ))}
      </div>
      {startTime && <div className="ml-14 mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>{startTime}</span><span>{addMin(startTime, total / 2)}</span><span>{addMin(startTime, total)}</span></div>}
      <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0.5 sm:grid-cols-4">{sums.map((s) => <li key={s.id} className="text-xs text-foreground"><span className="font-semibold tabular-nums">{s.min >= 60 ? `${Math.floor(s.min / 60)} h ${s.min % 60} min` : `${s.min} min`}</span> <span className="text-muted-foreground">{s.label}</span></li>)}</ul>
    </div>
  );
});
SleepHypnogram.displayName = "SleepHypnogram";

export { SleepHypnogram };
