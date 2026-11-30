"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { CheckMark, ring } from "./crm-bits";

export interface PlaybookStep { id: string; title: string; /** Group name such as "Week 1". Steps with the same phase sit together. */ phase: string; owner?: string }
export interface PlaybookChecklistProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue" | "title"> {
  name: string;
  steps: PlaybookStep[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (done: string[]) => void;
}

/** A customer success playbook run. Steps are grouped by phase, each phase shows its own count, and a bar at the top shows the run as a whole. */
const PlaybookChecklist = React.forwardRef<HTMLElement, PlaybookChecklistProps>(({ name, steps, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
  const [done, setDone] = useControllable<string[]>(value, defaultValue, onValueChange);
  const toggle = (id: string) => setDone(done.includes(id) ? done.filter((x) => x !== id) : [...done, id]);
  const phases = steps.reduce<string[]>((a, s) => (a.includes(s.phase) ? a : [...a, s.phase]), []);
  const n = steps.filter((s) => done.includes(s.id)).length;
  const pct = steps.length ? (n / steps.length) * 100 : 0;
  return (
    <section ref={ref} aria-label={name} className={cn("w-[26rem] max-w-full rounded-3xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3"><h3 className="m-0 text-base font-semibold">{name}</h3><p role="status" className="m-0 shrink-0 text-xs tabular-nums text-muted-foreground">{n} of {steps.length} done</p></div>
      <div role="progressbar" aria-label="Playbook progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-emerald-500 transition-[width] duration-300 ease-out" style={{ width: pct + "%" }} /></div>
      {phases.map((ph) => {
        const list = steps.filter((s) => s.phase === ph);
        const c = list.filter((s) => done.includes(s.id)).length;
        return (
          <div key={ph} className="mt-4">
            <p className="m-0 flex justify-between text-xs font-semibold uppercase tracking-wide text-muted-foreground"><span>{ph}</span><span className="tabular-nums">{c}/{list.length}</span></p>
            <ul className="m-0 mt-1 list-none p-0">
              {list.map((s) => {
                const on = done.includes(s.id);
                return (
                  <li key={s.id} className="list-none">
                    <button type="button" role="checkbox" aria-checked={on} onClick={() => toggle(s.id)} className={cn("flex min-h-11 w-full items-center gap-3 rounded-full px-2 text-left transition-colors duration-100 [@media(hover:hover)]:hover:bg-muted", ring)}>
                      <span aria-hidden className={cn("inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-150", on ? "border-transparent bg-emerald-500 text-white" : "border-border")}>{on && <CheckMark className="h-3.5 w-3.5" />}</span>
                      <span className={cn("min-w-0 flex-1 text-sm", on ? "text-muted-foreground line-through" : "text-foreground")}>{s.title}</span>
                      {s.owner && <span className="shrink-0 text-xs text-muted-foreground">{s.owner}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </section>
  );
});
PlaybookChecklist.displayName = "PlaybookChecklist";
export { PlaybookChecklist };
