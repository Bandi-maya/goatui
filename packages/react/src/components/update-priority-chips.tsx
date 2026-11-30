"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type UpdatePriority = "low" | "medium" | "high";
export interface UpdatePriorityChipsProps extends Base {
  value: UpdatePriority;
  onValueChange: (value: UpdatePriority) => void;
}

const PRIORITY: { id: UpdatePriority; word: string; hint: string }[] = [
  { id: "low", word: "Low", hint: "Quiet prompt" },
  { id: "medium", word: "Medium", hint: "Prompt on open" },
  { id: "high", word: "High", hint: "Required update" },
];

/** Update prompt priority as a radio group with a hint under each. Arrow keys move the choice. */
export const UpdatePriorityChips = React.forwardRef<HTMLDivElement, UpdatePriorityChipsProps>(({ value, onValueChange, className, label, ...props }, ref) => {
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    onValueChange(PRIORITY[(i + d + PRIORITY.length) % PRIORITY.length].id);
  };
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Update priority"} className={cn("flex w-full max-w-lg flex-wrap gap-2", className)} {...props}>
      {PRIORITY.map((p, i) => { const on = p.id === value; return (
        <button key={p.id} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onKeyDown={(e) => onKey(e, i)} onClick={() => onValueChange(p.id)} className={cn("box-border min-w-[6.5rem] flex-1 appearance-none rounded-xl border px-3 py-2 text-left transition-transform active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted")}><span className="block text-sm font-semibold text-foreground">{on && <span aria-hidden>{"\u2713 "}</span>}{p.word}</span><span className="block text-xs text-muted-foreground">{p.hint}</span></button>); })}
    </div>
  );
});
UpdatePriorityChips.displayName = "UpdatePriorityChips";
