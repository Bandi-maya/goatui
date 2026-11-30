"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type StarKey = "situation" | "task" | "action" | "result";

export interface StarOutlineChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Which parts of the answer you have outlined. */
  done?: Partial<Record<StarKey, boolean>>;
  defaultDone?: Partial<Record<StarKey, boolean>>;
  onDoneChange?: (done: Record<StarKey, boolean>) => void;
}

const PARTS: { k: StarKey; l: string; name: string; hint: string }[] = [
  { k: "situation", l: "S", name: "Situation", hint: "Where and when" },
  { k: "task", l: "T", name: "Task", hint: "What you owned" },
  { k: "action", l: "A", name: "Action", hint: "What you did" },
  { k: "result", l: "R", name: "Result", hint: "What changed" },
];

/** STAR answer chips: Situation, Task, Action, Result. Each is a toggle that reads To do or Outlined with a tick, and a line below counts how many are ready. */
const StarOutlineChips = React.forwardRef<HTMLDivElement, StarOutlineChipsProps>(({ done, defaultDone = {}, onDoneChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultDone), cur = done ?? inner;
  const full = (): Record<StarKey, boolean> => ({ situation: !!cur.situation, task: !!cur.task, action: !!cur.action, result: !!cur.result });
  const count = PARTS.filter((p) => cur[p.k]).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="group" aria-label="STAR outline" className="grid grid-cols-2 gap-2">{PARTS.map((p) => { const on = !!cur[p.k]; return (
        <button key={p.k} type="button" aria-pressed={on} onClick={() => { const n = { ...full(), [p.k]: !on }; setInner(n); onDoneChange?.(n); }} className={cn("flex min-h-14 items-center gap-2 rounded-md border-2 border-foreground px-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", on ? "bg-foreground text-background" : "text-foreground")}>
          <span aria-hidden className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 text-base font-semibold", on ? "border-background" : "border-foreground")}>{p.l}</span>
          <span className="min-w-0"><span className="block text-sm font-semibold">{p.name}</span><span className="block text-xs">{on ? "Outlined" : p.hint}</span></span>
        </button>); })}</div>
      <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{count} of 4 parts outlined{count === 4 ? ". Ready to practise." : "."}</p>
    </div>
  );
});
StarOutlineChips.displayName = "StarOutlineChips";

export { StarOutlineChips };
