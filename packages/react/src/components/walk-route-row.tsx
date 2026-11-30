"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WalkSection {
  id: string;
  from: string;
  to: string;
  /** Section distance. */
  km: number;
}

export interface WalkRouteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Route name. */
  route: string;
  /** Sections in order. */
  sections: WalkSection[];
  /** Distance unit text. Defaults to km. */
  unit?: string;
  /** Controlled selected section id. */
  selected?: string;
  /** Initial selected section id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the section id when a section is picked. */
  onSelectedChange?: (id: string) => void;
}

/** A route and distance row. The route with its total, a strip of sections sized by distance that can be picked, and the picked section written out (Section 2 of 3, Hut to Pass, 6.5 km, 12 km so far). Sections and distances are props. */
const WalkRouteRow = React.forwardRef<HTMLDivElement, WalkRouteRowProps>(({ route, sections, unit = "km", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string | undefined>(defaultSelected);
  const cur = selected ?? inner;
  const total = sections.reduce((a, s) => a + s.km, 0);
  const idx = sections.findIndex((s) => s.id === cur);
  const sofar = idx >= 0 ? sections.slice(0, idx + 1).reduce((a, s) => a + s.km, 0) : 0;
  const pick = (id: string) => { if (selected === undefined) setInner(id); onSelectedChange?.(id); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{route}</p><p className="text-xs font-semibold text-foreground">{total} {unit}</p></div>
      <div className="mt-2 flex gap-1" role="group" aria-label="Sections">
        {sections.map((s, i) => { const on = i === idx; return <button key={s.id} type="button" aria-pressed={on} aria-label={`Section ${i + 1}, ${s.from} to ${s.to}, ${s.km} ${unit}`} onClick={() => pick(s.id)} style={{ flexGrow: s.km }} className={cn("min-h-10 min-w-0 basis-0 rounded-md border-2 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>{i + 1}</button>; })}
      </div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{idx >= 0 && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{idx >= 0 ? `Section ${idx + 1} of ${sections.length}, ${sections[idx].from} to ${sections[idx].to}, ${sections[idx].km} ${unit}, ${sofar} ${unit} so far` : "Pick a section"}</p>
    </div>
  );
});
WalkRouteRow.displayName = "WalkRouteRow";

export { WalkRouteRow };
