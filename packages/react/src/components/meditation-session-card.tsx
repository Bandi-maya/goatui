"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MeditationSessionCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  teacher?: string;
  /** Length options in minutes. */
  lengths: readonly number[];
  /** Selected length. */
  length?: number;
  onLengthChange?: (m: number) => void;
  /** Sessions completed this week. */
  weekCount?: number;
  onBegin?: (minutes: number) => void;
}

/** A guided session card: pick a length with a radio group, see the week count, and press Begin. */
const MeditationSessionCard = React.forwardRef<HTMLDivElement, MeditationSessionCardProps>(({ title, teacher, lengths, length, onLengthChange, weekCount, onBegin, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(lengths[0]);
  const cur = length ?? inner;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between"><div><h3 className="text-base font-semibold text-foreground">{title}</h3>{teacher && <p className="text-xs text-muted-foreground">with {teacher}</p>}</div>{weekCount != null && <p className="text-xs tabular-nums text-muted-foreground">{weekCount} this week</p>}</div>
      <div role="radiogroup" aria-label="Length" className="mt-3 flex gap-1.5">{lengths.map((m) => <button key={m} type="button" role="radio" aria-checked={cur === m} onClick={() => { setInner(m); onLengthChange?.(m); }} className={cn("h-10 min-w-14 rounded-md border px-3 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", cur === m ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground")}>{m} min</button>)}</div>
      <button type="button" onClick={() => onBegin?.(cur)} className="mt-3 h-11 w-full rounded-md bg-foreground text-sm font-medium text-background transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Begin {cur} minute session</button>
    </div>
  );
});
MeditationSessionCard.displayName = "MeditationSessionCard";

export { MeditationSessionCard };
