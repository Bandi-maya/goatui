"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MockScoreTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Overall score 0 to 100. */
  score: number;
  /** Change from the last mock, in points. */
  change?: number;
  /** Sub scores, 0 to 100 each. */
  parts: readonly { label: string; score: number }[];
}

const band = (n: number) => (n >= 80 ? "Strong" : n >= 60 ? "Fair" : "Needs work");

/** A mock interview score tile. The overall score with a word for it (Strong, Fair, Needs work), the change from last time with a chevron, and a bar for each part (such as Clarity, Structure, Confidence) with its number and word. */
const MockScoreTile = React.forwardRef<HTMLDivElement, MockScoreTileProps>(({ score, change, parts, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-4", className)} {...props}>
    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Mock interview score</p>
    <p className="mt-1 flex items-baseline gap-2"><span className="text-4xl font-semibold tabular-nums text-foreground">{score}</span><span className="text-sm font-semibold text-foreground">{band(score)}</span>{change !== undefined && change !== 0 && <span className="flex items-center text-xs text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={change > 0 ? "M4.5 12.5L10 7l5.5 5.5" : "M4.5 7.5L10 13l5.5-5.5"} /></svg>{Math.abs(change)} {change > 0 ? "up" : "down"} since last</span>}</p>
    <ul className="mt-3 flex flex-col gap-2">{parts.map((p) => <li key={p.label}><div className="flex justify-between text-xs"><span className="font-semibold text-foreground">{p.label}</span><span className="tabular-nums text-foreground">{p.score}, {band(p.score)}</span></div><div role="meter" aria-label={p.label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={p.score} className="mt-0.5 h-2.5 rounded-sm border-2 border-foreground"><div className={cn("h-full", p.score >= 60 ? "bg-foreground" : "bg-foreground/50")} style={{ width: `${p.score}%` }} /></div></li>)}</ul>
  </div>
));
MockScoreTile.displayName = "MockScoreTile";

export { MockScoreTile };
