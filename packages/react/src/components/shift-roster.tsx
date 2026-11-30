"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RosterPerson { id: string; name: string; role?: string }
export interface RosterShift { id: string; personId: string; /** Index into `days`. */ day: number; start: string; end: string; label?: string }

export interface ShiftRosterProps {
  people: readonly RosterPerson[];
  days: readonly string[];
  shifts: readonly RosterShift[];
  onShiftSelect?: (shift: RosterShift) => void;
  /** Called when an empty cell is pressed. Leave out to make empty cells read-only. */
  onAddShift?: (personId: string, day: number) => void;
  className?: string;
}

/** People by day grid. Every shift is a button; empty cells can add a shift. Total hours per person are computed from start and end. */
function ShiftRoster({ people, days, shifts, onShiftSelect, onAddShift, className }: ShiftRosterProps) {
  const [sel, setSel] = React.useState<string | null>(null);
  const hours = (s: RosterShift) => { const [a, b] = [s.start, s.end].map((t) => { const [h, m] = t.split(":").map(Number); return h * 60 + (m || 0); }); return Math.max(0, (b < a ? b + 1440 : b) - a) / 60; };
  return (
    <div className={cn("w-full overflow-x-auto rounded-2xl border border-border bg-card text-card-foreground", className)}>
      <table className="w-full min-w-[34rem] border-collapse text-sm">
        <caption className="sr-only">Shift roster</caption>
        <thead>
          <tr className="border-b border-border text-left text-xs text-muted-foreground">
            <th scope="col" className="p-3 font-medium">Team</th>
            {days.map((d) => <th scope="col" key={d} className="p-2 font-medium">{d}</th>)}
            <th scope="col" className="p-3 text-right font-medium">Hours</th>
          </tr>
        </thead>
        <tbody>
          {people.map((p) => {
            const mine = shifts.filter((s) => s.personId === p.id);
            const total = mine.reduce((n, s) => n + hours(s), 0);
            return (
              <tr key={p.id} className="border-b border-border last:border-0">
                <th scope="row" className="p-3 text-left font-medium text-foreground">{p.name}{p.role && <span className="block text-xs font-normal text-muted-foreground">{p.role}</span>}</th>
                {days.map((d, i) => {
                  const here = mine.filter((s) => s.day === i);
                  return (
                    <td key={d} className="p-1 align-top">
                      {here.map((s) => (
                        <button key={s.id} type="button" aria-pressed={sel === s.id} aria-label={`${p.name}, ${d}, ${s.start} to ${s.end}${s.label ? ", " + s.label : ""}`}
                          onClick={() => { setSel(s.id); onShiftSelect?.(s); }}
                          className={cn("mb-1 min-h-11 w-full rounded-lg border px-2 py-1 text-left text-xs transition-[transform,background-color] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", sel === s.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-muted text-foreground hover:bg-accent")}>
                          <span className="block font-medium">{s.start} to {s.end}</span>
                          {s.label && <span className="block opacity-80">{s.label}</span>}
                        </button>
                      ))}
                      {here.length === 0 && (onAddShift
                        ? <button type="button" aria-label={`Add shift for ${p.name} on ${d}`} onClick={() => onAddShift(p.id, i)} className="min-h-11 w-full rounded-lg border border-dashed border-border text-xs text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Off, add</button>
                        : <span className="block p-2 text-xs text-muted-foreground">Off</span>)}
                    </td>
                  );
                })}
                <td className="p-3 text-right tabular-nums text-foreground">{Math.round(total * 10) / 10} h</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export { ShiftRoster };
