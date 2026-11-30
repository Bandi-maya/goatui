"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeGrade {
  id: string;
  /** Grade as written, for example Grade 2. */
  label: string;
  /** Length left in millimetres. */
  mm: number;
}

export interface FadeGradeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Clipper grades, shortest first. */
  grades: FadeGrade[];
  /** Controlled selected id. */
  selected?: string;
  /** Initial selected id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the id when the choice changes. */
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

/** A clipper grade row. A radio group of grades from shortest to longest, each with a bar whose length follows the millimetres and the grade in words, with a tick on the selected one. Arrow keys move the choice. Grades and lengths are props, nothing is advised about a cut. */
const FadeGradeRow = React.forwardRef<HTMLDivElement, FadeGradeRowProps>(({ grades, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(grades.map((g) => g.id), selected, defaultSelected, onSelectedChange);
  const ch = grades.find((g) => g.id === cur);
  const max = Math.max(1, ...grades.map((g) => g.mm));
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Clipper grade" className="flex flex-col gap-2">
        {grades.map((g, oi) => { const on = g.id === cur; return (
          <button key={g.id} type="button" role="radio" aria-checked={on} aria-disabled={!true} disabled={!true} data-id={g.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(g.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !true && "border-dashed")}>
            <span className="w-24 shrink-0 text-left text-sm font-semibold text-foreground">{g.label}</span>
            <span aria-hidden className="h-2 flex-1 rounded-md border-2 border-foreground bg-card"><span className="block h-full rounded-md bg-foreground" style={{ width: `${Math.max(4, (g.mm / max) * 100)}%` }} /></span>
            <span className="inline-flex w-16 shrink-0 items-center justify-end gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{g.mm} mm</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.label}, ${ch.mm} mm` : "Pick a grade"}</p>
    </div>
  );
});
FadeGradeRow.displayName = "FadeGradeRow";

export { FadeGradeRow };
