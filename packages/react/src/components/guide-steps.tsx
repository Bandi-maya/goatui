"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { CheckIcon } from "./trust-icons";

export interface GuideStep { id: string; title: string; detail?: React.ReactNode }
export interface GuideStepsProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  steps: GuideStep[];
  /** Controlled ids of finished steps. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (done: string[]) => void;
}

/** A how-to guide with steps you can check off. Finished steps fold their detail away, the count updates, and Reset clears them. */
const GuideSteps = React.forwardRef<HTMLElement, GuideStepsProps>(({ steps, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
  const [done, setDone] = useControllable<string[]>(value, defaultValue, onValueChange);
  const toggle = (id: string) => setDone(done.includes(id) ? done.filter((x) => x !== id) : [...done, id]);
  const n = steps.filter((s) => done.includes(s.id)).length;
  return (
    <section ref={ref} aria-label="Guide steps" className={cn("w-[40rem] max-w-full", className)} {...props}>
      <div className="mb-3 flex items-center justify-between gap-3"><p role="status" className="m-0 text-sm font-medium tabular-nums text-foreground">{n} of {steps.length} done</p>{n > 0 && <button type="button" onClick={() => setDone([])} className="inline-flex h-11 items-center rounded-full px-4 text-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">Reset</button>}</div>
      <ol className="m-0 list-none p-0">
        {steps.map((s, i) => {
          const on = done.includes(s.id);
          return (
            <li key={s.id} className="flex list-none gap-3">
              <div className="flex flex-col items-center"><button type="button" role="checkbox" aria-checked={on} aria-label={"Step " + (i + 1) + ": " + s.title} onClick={() => toggle(s.id)} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden className={cn("inline-flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold tabular-nums transition-colors duration-150", on ? "border-transparent bg-emerald-500 text-white" : "border-border text-foreground")}>{on ? <CheckIcon className="h-4 w-4" /> : i + 1}</span></button>{i < steps.length - 1 && <span aria-hidden className={cn("w-0.5 flex-1", on ? "bg-emerald-500/60" : "bg-border")} />}</div>
              <div className="min-w-0 flex-1 pb-5 pt-2.5"><p className={cn("m-0 text-sm font-semibold", on ? "text-muted-foreground line-through" : "text-foreground")}>{s.title}</p>{s.detail && !on && <div className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</div>}</div>
            </li>
          );
        })}
      </ol>
    </section>
  );
});
GuideSteps.displayName = "GuideSteps";
export { GuideSteps };
