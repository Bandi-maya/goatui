"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioStyle {
  id: string;
  /** Style name, for example Hip hop. */
  name: string;
  /** Position of the class level in the levels list, from 0. */
  levelIndex: number;
  /** Classes each week. */
  perWeek?: number;
}

export interface StudioLevelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dance styles on offer. */
  styles: StudioStyle[];
  /** Level names in order, for example Beginner, Improver, Intermediate, Advanced. */
  levels: string[];
  /** Controlled selected style id. */
  selected?: string;
  /** Initial selected style id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the style id when the choice changes. */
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
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A style and level row. A radio group of dance styles, each with one dot per level filled up to its own and the level named in words (Level 2 of 4, Improver), and the classes each week. Selected in words with a mark, arrow keys move the choice. Styles and levels are props, nothing is placed or assessed. */
const StudioLevelRow = React.forwardRef<HTMLDivElement, StudioLevelRowProps>(({ styles, levels, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(styles.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  const ch = styles.find((s) => s.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Style and level" className="flex flex-col gap-2">
        {styles.map((s, i) => { const on = s.id === cur; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} data-id={s.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{s.name}</span><span className="flex items-center gap-1 text-xs text-muted-foreground"><span aria-hidden className="flex gap-1">{levels.map((l, k) => <span key={l} className={cn("block h-2 w-2 rounded-full border-2 border-foreground", k <= s.levelIndex ? "bg-foreground" : "bg-card")} />)}</span>Level {s.levelIndex + 1} of {levels.length}, {levels[s.levelIndex]}{s.perWeek ? `, ${`${s.perWeek} ${s.perWeek === 1 ? "class" : "classes"}`} a week` : ""}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ${levels[ch.levelIndex]}` : "Pick a style"}</p>
    </div>
  );
});
StudioLevelRow.displayName = "StudioLevelRow";

export { StudioLevelRow };
