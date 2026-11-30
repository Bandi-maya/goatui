"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface AtsTip { id: string; text: string; done?: boolean }
export interface AtsScoreTileProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** 0 to 100. */
  score: number;
  tips?: AtsTip[];
}

const band = (s: number) => (s >= 80 ? "Strong" : s >= 60 ? "Okay" : "Needs work");

/** ATS readability score with a band word and a tip list. The app computes the score. */
export const AtsScoreTile = React.forwardRef<HTMLDivElement, AtsScoreTileProps>(({ score, tips, className, label, ...props }, ref) => {
  const s = Math.min(100, Math.max(0, Math.round(score)));
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-sm gap-2 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <span className="text-xs text-muted-foreground">{label ?? "ATS score"}</span>
      <div className="flex items-baseline gap-2"><span className="text-3xl font-bold tabular-nums text-foreground">{s}</span><span className="text-xs text-muted-foreground">of 100</span><span className={cn("ml-auto rounded-full px-2 py-0.5 text-xs font-semibold", s >= 80 ? "bg-success/15 text-success" : s >= 60 ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive")}>{band(s)}</span></div>
      <div role="meter" aria-label={label ?? "ATS score"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={s} className="h-2 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", s >= 80 ? "bg-success" : s >= 60 ? "bg-warning" : "bg-destructive")} style={{ width: `${s}%` }} /></div>
      {tips && tips.length > 0 && <ul className="m-0 grid list-none gap-1 p-0">{tips.map((t) => <li key={t.id} className={cn("flex gap-2 text-xs", t.done ? "text-muted-foreground line-through" : "text-foreground")}><span aria-hidden>{t.done ? "\u2713" : "\u2022"}</span><span>{t.done && <span className="sr-only">Done: </span>}{t.text}</span></li>)}</ul>}
    </div>
  );
});
AtsScoreTile.displayName = "AtsScoreTile";
