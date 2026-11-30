"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TriggerChip { id: string; label: string; /** Times it showed up recently. */ count?: number }

export interface TriggerChipGroupProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  triggers: readonly TriggerChip[];
  selected?: readonly string[];
  defaultSelected?: readonly string[];
  onSelectedChange?: (ids: string[]) => void;
  legend?: string;
}

/** Chips for what set off a craving or a mood. Several can be on at once, an on chip shows a tick and is filled, and the number of recent hits is written inside the chip. */
const TriggerChipGroup = React.forwardRef<HTMLFieldSetElement, TriggerChipGroupProps>(({ triggers, selected, defaultSelected = [], onSelectedChange, legend = "What set it off?", className, ...props }, ref) => {
  const [inner, setInner] = React.useState<readonly string[]>(defaultSelected), cur = selected ?? inner;
  const toggle = (id: string) => { const n = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; setInner(n); onSelectedChange?.([...n]); };
  return (
    <fieldset ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <legend className="px-1 text-sm font-semibold text-foreground">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {triggers.map((t) => {
          const on = cur.includes(t.id);
          return (
            <button key={t.id} type="button" aria-pressed={on} onClick={() => toggle(t.id)} className={cn("flex min-h-10 items-center gap-1.5 rounded-md border-2 px-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", on ? "border-foreground bg-foreground text-background" : "border-border text-foreground hover:border-foreground")}>
              {on && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}
              {t.label}
              {t.count !== undefined && <span className="text-xs font-normal tabular-nums opacity-80">x{t.count}</span>}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{cur.length ? `${cur.length} chosen.` : "None chosen."}</p>
    </fieldset>
  );
});
TriggerChipGroup.displayName = "TriggerChipGroup";

export { TriggerChipGroup };
