"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { CheckIcon } from "../lib/icons";

export interface PassTierWorker { level: number; free?: string; premium?: string }
export interface SeasonPassTrackPropsWorker extends React.HTMLAttributes<HTMLDivElement> {
  tiers: readonly PassTierWorker[];
  /** Current tier reached. */
  level: number;
  /** Whether the premium track is owned. */
  premium?: boolean;
  onClaim?: (level: number, track: "free" | "premium") => void;
}

/** Horizontal reward track with a free row and a premium row. Reached tiers can be claimed, and a locked premium row is labelled. */
const SeasonPassTrackWorker = React.forwardRef<HTMLDivElement, SeasonPassTrackPropsWorker>(({ tiers, level, premium = false, onClaim, className, ...props }, ref) => {
  const [claimed, setClaimed] = React.useState<ReadonlySet<string>>(new Set());
  const claim = (l: number, t: "free" | "premium") => { setClaimed((s) => new Set(s).add(l + t)); onClaim?.(l, t); };
  const cell = (t: PassTierWorker, track: "free" | "premium") => {
    const reward = t[track]; if (!reward) return <div className="h-14 rounded-md border border-dashed border-border" aria-hidden />;
    const reached = t.level <= level, locked = track === "premium" && !premium, done = claimed.has(t.level + track), can = reached && !locked && !done;
    return <button type="button" disabled={!can} onClick={() => claim(t.level, track)} aria-label={`${track === "free" ? "Free" : "Premium"} tier ${t.level}: ${reward}. ${done ? "Claimed" : locked ? "Premium locked" : reached ? "Claim" : "Not reached"}`} className={cn("flex h-14 w-full flex-col items-center justify-center rounded-md border px-1 text-center text-[11px] leading-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default", can ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground", done && "bg-muted")}>{done ? <CheckIcon className="h-4 w-4" /> : <span className="line-clamp-2">{reward}</span>}</button>;
  };
  return (
    <div ref={ref} className={cn("overflow-x-auto rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="grid w-max grid-flow-col auto-cols-[5rem] gap-2">
        {tiers.map((t) => <div key={t.level} className="flex flex-col gap-2">{cell(t, "premium")}<div className={cn("flex h-7 items-center justify-center rounded-md text-xs font-semibold tabular-nums", t.level <= level ? "bg-foreground text-background" : "bg-muted text-muted-foreground")}>{t.level}</div>{cell(t, "free")}</div>)}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Top row premium{premium ? "" : " (locked)"}, bottom row free. You are on tier {level}.</p>
    </div>
  );
});
SeasonPassTrackWorker.displayName = "SeasonPassTrackWorker";

export { SeasonPassTrackWorker };
