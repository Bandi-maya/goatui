"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CookLevel {
  id: string;
  /** Level name, for example Beginner. */
  name: string;
  /** What the class assumes, text from the school. */
  assumes: string;
}

export interface CookLevelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Levels in order, easiest first. */
  levels: CookLevel[];
  /** Level the class is taught at, as an id. */
  taughtAt: string;
  /** Controlled picked level id. */
  selected?: string;
  /** Initial picked level id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the level id. */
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

/** A skill level row. A step scale of the levels in order, a mark above the level the class is taught at, and the picked level written out. When the pick is below the taught level it says Class is taught above your level, when above it says Class is taught below your level. The text for each level is the school's, nothing is advised. */
const CookLevelRow = React.forwardRef<HTMLDivElement, CookLevelRowProps>(({ levels, taughtAt, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(levels.map((l) => l.id), selected, defaultSelected, onSelectedChange);
  const ti = levels.findIndex((l) => l.id === taughtAt);
  const ci = levels.findIndex((l) => l.id === cur);
  const rel = ci < 0 || ti < 0 ? "" : ci < ti ? "Class is taught above your level" : ci > ti ? "Class is taught below your level" : "Class is taught at your level";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", ci >= 0 && ci < ti ? "border-dashed border-warning" : "border-border", className)} {...props}>
      <div role="radiogroup" aria-label="Skill level" className="grid gap-1" style={{ gridTemplateColumns: `repeat(${levels.length}, minmax(0, 1fr))` }}>
        {levels.map((l, i) => { const on = l.id === cur; return (
          <div key={l.id} className="flex flex-col items-stretch gap-1"><span aria-hidden className="h-4 text-center text-xs font-semibold text-foreground">{i === ti ? "▼" : ""}</span>
          <button key={l.id} type="button" role="radio" aria-checked={on} data-id={l.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(l.id)} onKeyDown={(e) => onKey(e, i)} className={cn("inline-flex min-h-10 w-full items-center justify-center gap-1 rounded-md border-2 bg-card px-1 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>} {l.name}</button></div>); })}
      </div>
      <p className="mt-1 text-xs text-muted-foreground">Chevron marks the level taught:  {levels[ti]?.name ?? "unknown"}{levels[ti] ? `, ${levels[ti].assumes}` : ""}</p>
      <p role="status" className="text-xs font-semibold text-foreground">{ci >= 0 ? `${levels[ci].name}. ${rel}` : "Pick a level"}</p>
    </div>
  );
});
CookLevelRow.displayName = "CookLevelRow";

export { CookLevelRow };
