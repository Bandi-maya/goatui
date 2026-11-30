"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TastingOption {
  id: string;
  name: string;
  /** Short note, for example Vegetarian. */
  note?: string;
}

export interface TastingChoiceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Course name, for example Main course. */
  course: string;
  options: readonly TastingOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** A menu tasting choice row. A course heading and a radio list of dishes with notes. The chosen dish has a tick and a heavy border, and the heading says Chosen or Not chosen yet. Arrow keys move the choice. */
const TastingChoiceRow = React.forwardRef<HTMLDivElement, TastingChoiceRowProps>(({ course, options, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const pick = (id: string) => { if (value === undefined) setInner(id); onValueChange?.(id); };
  const key = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    pick(options[(i + d + options.length) % options.length].id);
  };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{course}</p>
        <p className="text-xs font-semibold text-muted-foreground">{v ? "Chosen" : "Not chosen yet"}</p>
      </div>
      <div role="radiogroup" aria-label={course} className="mt-2 flex flex-col gap-1.5">
        {options.map((o, i) => { const on = v === o.id; return (
          <button key={o.id} type="button" role="radio" aria-checked={on} tabIndex={on || (!v && i === 0) ? 0 : -1} onClick={() => pick(o.id)} onKeyDown={(e) => key(e, i)} className={cn("flex min-h-12 w-full items-center gap-3 rounded-md border-2 px-3 py-2 text-left transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-foreground" : "border-border hover:bg-muted")}>
            <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-foreground", on && "bg-foreground text-background")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            <span className="min-w-0 flex-1"><span className="block break-words text-sm font-semibold text-foreground">{o.name}</span>{o.note && <span className="block text-xs text-muted-foreground">{o.note}</span>}</span>
          </button>
        ); })}
      </div>
    </div>
  );
});
TastingChoiceRow.displayName = "TastingChoiceRow";

export { TastingChoiceRow };
