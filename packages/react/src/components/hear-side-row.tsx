"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type HearSide = "left" | "right" | "both";

export interface HearSideOption {
  id: HearSide;
  /** Note under the side, for example Aid fitted. */
  note?: string;
}

export interface HearSideRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sides on offer. */
  options: HearSideOption[];
  /** Controlled selected side. */
  selected?: HearSide;
  /** Initial selected side when uncontrolled. */
  defaultSelected?: HearSide;
  /** Called with the side when the choice changes. */
  onSelectedChange?: (side: HearSide) => void;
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
const NAMES: Record<HearSide, { word: string; mark: string }> = { left: { word: "Left ear", mark: "L" }, right: { word: "Right ear", mark: "R" }, both: { word: "Both ears", mark: "L R" } };

/** An ear side row. A radio group of Left ear, Right ear and Both ears, each with a letter mark and a note, selected in words with a tick and a primary border. Arrow keys move the choice. The side is a prop or the parent's, nothing is judged. */
const HearSideRow = React.forwardRef<HTMLDivElement, HearSideRowProps>(({ options, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(options.map((o) => o.id), selected, defaultSelected, onSelectedChange as ((id: string) => void) | undefined);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Ear side" className="grid grid-cols-3 gap-2">
        {options.map((o, i) => { const on = o.id === cur; return (
          <button key={o.id} type="button" role="radio" aria-checked={on} data-id={o.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(o.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 flex-col items-center gap-1 rounded-md border-2 bg-card p-2 text-center transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
            <span aria-hidden className={cn("flex h-8 min-w-8 items-center justify-center rounded-md border-2 px-1 text-xs font-semibold text-foreground", on ? "border-primary" : "border-foreground")}>{NAMES[o.id].mark}</span>
            <span className="text-xs font-semibold text-foreground">{NAMES[o.id].word}</span>
            {o.note && <span className="text-xs text-muted-foreground">{o.note}</span>}
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{cur ? NAMES[cur as HearSide].word : "Pick a side"}</p>
    </div>
  );
});
HearSideRow.displayName = "HearSideRow";

export { HearSideRow };
