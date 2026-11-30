"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CareTask { id: string; label: string; /** Days until due. Zero is today, negative is overdue. */ dueIn: number }

export interface PlantCareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  plant: string;
  /** Short place or pot text. */
  place?: string;
  tasks: readonly CareTask[];
  onDone?: (id: string) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const when = (d: number) => (d < 0 ? `${-d} day${d === -1 ? "" : "s"} overdue` : d === 0 ? "Today" : d === 1 ? "Tomorrow" : `In ${d} days`);

/** A plant with its care tasks in order of urgency. Each task says when it is due in words, overdue tasks carry an exclamation mark and bold text, and a Done button logs it. */
const PlantCareRow = React.forwardRef<HTMLDivElement, PlantCareRowProps>(({ plant, place, tasks, onDone, className, ...props }, ref) => {
  const sorted = [...tasks].sort((a, b) => a.dueIn - b.dueIn);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="min-w-0 break-words text-sm font-semibold text-foreground">{plant}</p>{place && <p className="shrink-0 text-xs text-muted-foreground">{place}</p>}</div>
      <ul className="mt-1">
        {sorted.map((t) => (
          <li key={t.id} className="flex min-h-11 items-center gap-2 border-t border-border first:border-t-0">
            <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-xs font-semibold", t.dueIn < 0 ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground")}>{t.dueIn < 0 ? "!" : ""}</span>
            <span className="min-w-0 flex-1 text-sm text-foreground">{t.label}</span>
            <span className={cn("shrink-0 text-xs tabular-nums", t.dueIn < 0 ? "font-semibold text-foreground" : "text-muted-foreground")}>{when(t.dueIn)}</span>
            {onDone && <button type="button" aria-label={`Mark ${t.label} done for ${plant}`} onClick={() => onDone(t.id)} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground px-2.5 text-sm font-semibold text-foreground", focus)}>Done</button>}
          </li>
        ))}
        {sorted.length === 0 && <li className="py-2 text-sm text-muted-foreground">Nothing due.</li>}
      </ul>
    </div>
  );
});
PlantCareRow.displayName = "PlantCareRow";

export { PlantCareRow };
