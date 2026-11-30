"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiveCert {
  id: string;
  /** Level name, for example Open Water. */
  name: string;
  /** Training agency, for example Fictional Dive Federation. */
  agency: string;
}

export interface DiveCertRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Certification levels the diver can pick from. */
  levels: DiveCert[];
  /** Last dive text, for example 3 months ago. */
  lastDive?: string;
  /** Controlled selected level id. */
  selected?: string;
  /** Initial selected level id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the level id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

const useRadio = (ids: string[], selected: string | undefined, defaultSelected: string | undefined, on?: (id: string) => void) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); on?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const id = ids[(i + step + ids.length) % ids.length];
    pick(id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${id}"]`) as HTMLElement | null)?.focus();
  };
  return { cur, pick, onKey };
};

/** A certification level row. A radio group of levels with the agency, Selected in words with a mark, the last dive as text and the chosen level written out. Arrow keys move the choice. Levels are props, nothing is checked. */
const DiveCertRow = React.forwardRef<HTMLDivElement, DiveCertRowProps>(({ levels, lastDive, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(levels.map((l) => l.id), selected, defaultSelected, onSelectedChange);
  const ch = levels.find((l) => l.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Certification level" className="flex flex-col gap-2">
        {levels.map((l, i) => { const on = l.id === cur; return (
          <button key={l.id} type="button" role="radio" aria-checked={on} data-id={l.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(l.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{l.name}</span><span className="block break-words text-xs text-muted-foreground">{l.agency}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}${lastDive ? `, last dive ${lastDive}` : ""}` : "No level chosen"}</p>
    </div>
  );
});
DiveCertRow.displayName = "DiveCertRow";

export { DiveCertRow };
