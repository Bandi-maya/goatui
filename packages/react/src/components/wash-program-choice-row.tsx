"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WashProgram {
  id: string;
  name: string;
  detail?: string;
}

export interface WashProgramChoiceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Programs to choose from. */
  programs: WashProgram[];
  /** Controlled selected program id. */
  selected?: string;
  /** Initial selected program id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the program id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

/** A wash program choice row. A radio group of programs with a name and detail each, Selected in words with a mark, controlled or uncontrolled, arrow keys move the choice. */
const WashProgramChoiceRow = React.forwardRef<HTMLDivElement, WashProgramChoiceRowProps>(({ programs, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); onSelectedChange?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const n = programs[(i + step + programs.length) % programs.length];
    pick(n.id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${n.id}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div ref={ref} role="radiogroup" aria-label="Wash program" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {programs.map((p, i) => {
        const on = p.id === cur;
        return (
          <button key={p.id} type="button" role="radio" aria-checked={on} data-id={p.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(p.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{p.name}</span>{p.detail && <span className="block text-xs text-muted-foreground">{p.detail}</span>}</span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
WashProgramChoiceRow.displayName = "WashProgramChoiceRow";

export { WashProgramChoiceRow };
