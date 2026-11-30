"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InterviewerRow { id: string; name: string; /** Free slot ids */ free: readonly string[] }
export interface InterviewerAvailabilityGridProps {
  interviewers: readonly InterviewerRow[];
  /** Column slots, id and label. */
  slots: readonly { id: string; label: string }[];
  /** Selected pair "interviewerId:slotId". */
  value?: readonly string[];
  onChange?: (value: string[]) => void;
  className?: string;
}

/** Who is free when. Free cells are toggles; busy cells say "Busy". Selected cells say "Picked". */
function InterviewerAvailabilityGrid({ interviewers, slots, value, onChange, className }: InterviewerAvailabilityGridProps) {
  const [inner, setInner] = React.useState<string[]>([]);
  const cur = value ?? inner;
  const flip = (k: string) => { const n = cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]; if (value === undefined) setInner(n); onChange?.(n); };
  return (
    <div className={cn("w-full overflow-x-auto rounded-2xl border border-border bg-card text-card-foreground", className)}>
      <table className="w-full min-w-[26rem] border-collapse text-xs">
        <caption className="sr-only">Interviewer availability</caption>
        <thead><tr className="border-b border-border"><td />{slots.map((s) => <th key={s.id} scope="col" className="p-2 font-medium text-muted-foreground">{s.label}</th>)}</tr></thead>
        <tbody>{interviewers.map((r) => <tr key={r.id} className="border-b border-border last:border-0"><th scope="row" className="p-2 text-left text-sm font-medium text-foreground">{r.name}</th>
          {slots.map((s) => { const k = `${r.id}:${s.id}`; const free = r.free.includes(s.id); const on = cur.includes(k);
            return <td key={s.id} className="p-1">{free
              ? <button type="button" aria-pressed={on} aria-label={`${r.name}, ${s.label}, ${on ? "picked" : "free"}`} onClick={() => flip(k)} className={cn("min-h-11 w-full rounded-lg border transition-[transform,background-color] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-muted text-foreground hover:bg-accent")}>{on ? "Picked" : "Free"}</button>
              : <span className="block p-2 text-center text-muted-foreground">Busy</span>}</td>; })}</tr>)}</tbody>
      </table>
    </div>
  );
}

export { InterviewerAvailabilityGrid };
