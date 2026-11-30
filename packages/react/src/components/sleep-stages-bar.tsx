"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SleepStage = "awake" | "rem" | "light" | "deep";
export interface SleepSegment { stage: SleepStage; /** Minutes. */ minutes: number }
export interface SleepStagesBarProps extends React.HTMLAttributes<HTMLDivElement> {
  segments: readonly SleepSegment[];
  /** Clock time asleep, for the axis, such as "23:10". */
  start?: string;
}

const ORDER: SleepStage[] = ["awake", "rem", "light", "deep"];
const LABEL: Record<SleepStage, string> = { awake: "Awake", rem: "REM", light: "Light", deep: "Deep" };
const hm = (m: number) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;

/** Sleep as a stepped hypnogram: each stage sits on its own row so stages differ by position, not just colour. Totals per stage are listed below. */
const SleepStagesBar = React.forwardRef<HTMLDivElement, SleepStagesBarProps>(({ segments, start, className, ...props }, ref) => {
  const total = segments.reduce((a, s) => a + s.minutes, 0) || 1;
  let x = 0;
  const sums = Object.fromEntries(ORDER.map((s) => [s, segments.filter((g) => g.stage === s).reduce((a, g) => a + g.minutes, 0)])) as Record<SleepStage, number>;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold tabular-nums text-foreground">{hm(total - sums.awake)} asleep <span className="font-normal text-muted-foreground">of {hm(total)} in bed</span></p>
      <div role="img" aria-label={`Sleep stages. ${ORDER.map((s) => `${LABEL[s]} ${hm(sums[s])}`).join(", ")}`} className="relative mt-2 h-24">
        {ORDER.map((s, r) => <span key={s} aria-hidden className="absolute inset-x-0 border-t border-dashed border-border text-[10px] text-muted-foreground" style={{ top: `${(r / 4) * 100}%` }}>{LABEL[s]}</span>)}
        <div aria-hidden className="absolute inset-y-0 left-11 right-0">{segments.map((g, i) => { const l = (x / total) * 100, w = (g.minutes / total) * 100; x += g.minutes; const r = ORDER.indexOf(g.stage); return <span key={i} aria-hidden className={cn("absolute h-4 rounded-sm", g.stage === "awake" ? "border border-foreground bg-transparent" : g.stage === "deep" ? "bg-foreground" : g.stage === "rem" ? "bg-primary" : "bg-muted-foreground/60")} style={{ left: `${l}%`, width: `${Math.max(w, 0.8)}%`, top: `${(r / 4) * 100 + 8}%` }} />; })}</div>
      </div>
      {start && <p className="mt-1 text-xs tabular-nums text-muted-foreground">From {start}</p>}
      <dl className="mt-2 grid grid-cols-4 gap-2 text-center">{ORDER.map((s) => <div key={s}><dd className="text-sm font-semibold tabular-nums text-foreground">{hm(sums[s])}</dd><dt className="text-[11px] text-muted-foreground">{LABEL[s]}</dt></div>)}</dl>
    </div>
  );
});
SleepStagesBar.displayName = "SleepStagesBar";

export { SleepStagesBar };
