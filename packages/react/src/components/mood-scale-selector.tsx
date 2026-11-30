"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { useControllable } from "../lib/use-controllable";

export interface MoodScaleSelectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** 1 to 5, or null for none. */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (v: number | null) => void;
  /** Tags the user can add. */
  tags?: readonly string[];
  selectedTags?: readonly string[];
  onTagsChange?: (tags: readonly string[]) => void;
}

const MOODS = ["Awful", "Low", "Okay", "Good", "Great"];

/** A five step mood scale drawn as simple face glyphs with a word for each, and optional tags. The scale is a radio group, so arrow keys move. */
const MoodScaleSelector = React.forwardRef<HTMLDivElement, MoodScaleSelectorProps>(({ value, defaultValue = null, onValueChange, tags, selectedTags, onTagsChange, className, ...props }, ref) => {
  const [v, setV] = useControllable<number | null>(value, defaultValue, onValueChange);
  const [t, setT] = React.useState<readonly string[]>(selectedTags ?? []);
  const sel = selectedTags ?? t;
  const mouth = ["M6 16c1.5-3 6.5-3 8 0", "M6 15.5c1.5-1.5 6.5-1.5 8 0", "M6 14.5h8", "M6 13c1.5 1.8 6.5 1.8 8 0", "M5.5 12c1.8 3.5 7.2 3.5 9 0"];
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <p id="mood-q" className="text-sm font-medium text-foreground">How are you feeling?</p>
      <div role="radiogroup" aria-labelledby="mood-q" className="mt-2 grid grid-cols-5 gap-1.5">
        {MOODS.map((m, i) => { const on = v === i + 1; return (
          <button key={m} type="button" role="radio" aria-checked={on} tabIndex={on || (v == null && i === 0) ? 0 : -1} onClick={() => setV(on ? null : i + 1)}
            onKeyDown={(e) => { const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0; if (d) { e.preventDefault(); setV(Math.min(Math.max((v ?? i + 1) + d, 1), 5)); } }}
            className={cn("flex flex-col items-center gap-1 rounded-md border py-2 text-xs transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:bg-muted/50")}>
            <svg aria-hidden viewBox="0 0 20 20" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="10" cy="10" r="8.5" /><path d="M7 8v.5M13 8v.5" strokeWidth="2" /><path d={mouth[i]} /></svg>{m}
          </button>); })}
      </div>
      {tags && tags.length > 0 && <ul className="mt-3 flex flex-wrap gap-1.5">{tags.map((g) => { const on = sel.includes(g); return <li key={g}><button type="button" aria-pressed={on} onClick={() => { const n = on ? sel.filter((x) => x !== g) : [...sel, g]; setT(n); onTagsChange?.(n); }} className={cn("h-8 rounded-md border px-2.5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-foreground bg-muted font-medium text-foreground" : "border-border text-foreground")}>{g}</button></li>; })}</ul>}
    </div>
  );
});
MoodScaleSelector.displayName = "MoodScaleSelector";

export { MoodScaleSelector };
