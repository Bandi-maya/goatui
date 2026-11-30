"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ScaleOfDayCardProps extends Base {
  /** Scale name, for example "D major". */
  scale: string;
  /** Note names in order. */
  notes: string[];
  /** Suggested tempo in BPM. */
  tempo?: number;
  onPractice?: () => void;
}

/** Scale of the day with its notes and a suggested tempo. */
export const ScaleOfDayCard = React.forwardRef<HTMLDivElement, ScaleOfDayCardProps>(({ scale, notes, tempo, onPractice, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-sm rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Scale of the day"}</p>
    <p className="m-0 mt-1 text-lg font-bold text-foreground">{scale}</p>
    <ul className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0" aria-label={`${scale} notes`}>
      {notes.map((n, i) => <li key={`${n}-${i}`} className="inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-md bg-muted px-1.5 text-xs font-semibold tabular-nums text-foreground">{n}</li>)}
    </ul>
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {tempo !== undefined && <p className="m-0 min-w-0 flex-1 text-xs tabular-nums text-muted-foreground">Start at {tempo} BPM</p>}
      {onPractice && <button type="button" onClick={onPractice} aria-label={`Practice ${scale}`} className="h-8 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Practice</button>}
    </div>
  </div>
));
ScaleOfDayCard.displayName = "ScaleOfDayCard";
