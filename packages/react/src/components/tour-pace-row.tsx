"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaceGroup {
  id: string;
  name: string;
  /** Pace text, for example About 18 km/h. */
  pace: string;
  /** Riders already in the group. */
  riders: number;
  /** Most riders in the group. */
  capacity: number;
}

export interface TourPaceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rider groups on offer. */
  groups: PaceGroup[];
  /** Controlled selected group id. */
  selected?: string;
  /** Initial selected group id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the group id when the choice changes. */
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

/** A rider group pace row. A radio group of groups with the pace text and places left in words (4 places left, Full). Full groups are disabled and skipped by the arrow keys. Selected in words with a mark. Pace and counts are props. */
const TourPaceRow = React.forwardRef<HTMLDivElement, TourPaceRowProps>(({ groups, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = groups.filter((g) => g.riders < g.capacity);
  const { cur, pick, onKey } = useRadio(open.map((g) => g.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Rider group" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {groups.map((g) => {
        const left = g.capacity - g.riders;
        const full = left <= 0;
        const on = !full && g.id === cur;
        const i = open.indexOf(g);
        return (
          <button key={g.id} type="button" role="radio" aria-checked={on} disabled={full} data-id={g.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(g.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : full ? "border-dashed border-border" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{g.name}</span><span className="block text-xs text-muted-foreground">{g.pace}</span><span className="block text-xs font-semibold text-foreground">{full ? "Full" : `${left} ${left === 1 ? "place" : "places"} left`}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
TourPaceRow.displayName = "TourPaceRow";

export { TourPaceRow };
