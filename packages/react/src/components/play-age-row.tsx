"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayZone {
  id: string;
  /** Zone as written, for example Toddler zone. */
  name: string;
  /** Ages as written, for example 0 to 2. */
  ages: string;
  /** Height limit in centimetres, as the setting states it. */
  maxHeight?: number;
  /** True when the zone is open for the session. */
  open: boolean;
}

export interface PlayAgeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Zones in the play centre. */
  zones: PlayZone[];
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

/** An age zone row. A radio group of play zones with the ages and the height limit the setting states (ages 0 to 2, up to 95 cm), and Open, Closed or Selected in words with a mark. Closed zones are disabled and dashed, arrow keys move among open zones. Zones and limits are props, nothing is advised. */
const PlayAgeRow = React.forwardRef<HTMLDivElement, PlayAgeRowProps>(({ zones, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = zones.filter((z) => z.open);
  const { cur, pick, onKey } = useRadio(open.map((z) => z.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((z) => z.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Play zone" className="flex flex-col gap-2">
        {zones.map((z) => { const oi = open.findIndex((o) => o.id === z.id); const on = z.id === cur && z.open; return (
          <button key={z.id} type="button" role="radio" aria-checked={on} aria-disabled={!z.open} disabled={!z.open} data-id={z.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(z.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !z.open && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{z.name}</span><span className="block text-xs text-muted-foreground">Ages {z.ages}{z.maxHeight ? `, up to ${z.maxHeight} cm` : ""}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!z.open ? "Closed" : on ? "Selected" : "Open"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ages ${ch.ages}` : "Pick a zone"}</p>
    </div>
  );
});
PlayAgeRow.displayName = "PlayAgeRow";

export { PlayAgeRow };
