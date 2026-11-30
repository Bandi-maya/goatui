"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LoggedSet { id: string; weight: number; reps: number; done: boolean }
export interface SetLoggerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  exercise: string;
  sets: readonly LoggedSet[];
  unit?: "kg" | "lb";
  /** Last session's best, shown as a hint. */
  previous?: string;
  onSetsChange?: (sets: readonly LoggedSet[]) => void;
}

/** A workout set table. Edit weight and reps, tick a set done, and add a set that copies the last one. Fully controlled by sets. */
const SetLogger = React.forwardRef<HTMLDivElement, SetLoggerProps>(({ exercise, sets, unit = "kg", previous, onSetsChange, className, ...props }, ref) => {
  const upd = (id: string, p: Partial<LoggedSet>) => onSetsChange?.(sets.map((s) => (s.id === id ? { ...s, ...p } : s)));
  const inp = "h-10 w-full rounded-md border border-input bg-background text-center text-sm tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const vol = sets.filter((s) => s.done).reduce((a, s) => a + s.weight * s.reps, 0);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><h3 className="text-sm font-semibold text-foreground">{exercise}</h3>{previous && <span className="text-xs text-muted-foreground">Last: {previous}</span>}</div>
      <div className="mt-2 grid grid-cols-[2rem_1fr_1fr_2.75rem] items-center gap-2 text-[11px] uppercase text-muted-foreground"><span>Set</span><span className="text-center">{unit}</span><span className="text-center">Reps</span><span className="text-center">Done</span></div>
      <ul className="mt-1 space-y-1.5">{sets.map((s, i) => (
        <li key={s.id} className={cn("grid grid-cols-[2rem_1fr_1fr_2.75rem] items-center gap-2 rounded-md", s.done && "bg-muted")}>
          <span className="text-center text-sm tabular-nums text-muted-foreground">{i + 1}</span>
          <input aria-label={`Set ${i + 1} weight`} inputMode="decimal" value={s.weight} onChange={(e) => upd(s.id, { weight: Number(e.target.value) || 0 })} className={inp} />
          <input aria-label={`Set ${i + 1} reps`} inputMode="numeric" value={s.reps} onChange={(e) => upd(s.id, { reps: Number(e.target.value) || 0 })} className={inp} />
          <input type="checkbox" aria-label={`Set ${i + 1} done`} checked={s.done} onChange={(e) => upd(s.id, { done: e.target.checked })} className="mx-auto h-6 w-6 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        </li>))}</ul>
      <div className="mt-3 flex items-center justify-between"><button type="button" onClick={() => { const l = sets[sets.length - 1]; onSetsChange?.([...sets, { id: `s${sets.length + 1}-${Date.now()}`, weight: l?.weight ?? 0, reps: l?.reps ?? 0, done: false }]); }} className="h-10 rounded-md border border-border px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add set</button><span className="text-xs tabular-nums text-muted-foreground">Volume {vol.toLocaleString()} {unit}</span></div>
    </div>
  );
});
SetLogger.displayName = "SetLogger";

export { SetLogger };
