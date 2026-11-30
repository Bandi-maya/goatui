"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskAreaRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Body areas on offer. */
  areas: InkdeskArea[];
  /** Controlled area id. */
  selected?: string;
  /** Initial area id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

export interface InkdeskArea {
  id: string;
  /** Area as written, for example Forearm. */
  name: string;
  /** Largest side in centimetres the studio lists for the area. */
  maxCm: number;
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

/** A body area row. A radio group of areas, each with the largest design the studio lists for it in centimetres and a tick when selected, arrow keys move among them. A line gives the area and the limit (Forearm, up to 20 cm) or Pick an area. Areas and limits are props from the studio, nothing is advised. */
const InkdeskAreaRow = React.forwardRef<HTMLDivElement, InkdeskAreaRowProps>(({ areas, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(areas.map((a) => a.id), selected, defaultSelected, onSelectedChange);
  const ch = areas.find((a) => a.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Body area" className="flex flex-col gap-2">
        {areas.map((a, i) => { const on = a.id === cur; return (
          <button key={a.id} type="button" role="radio" aria-checked={on} data-id={a.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(a.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
            <span className="text-sm font-semibold text-foreground">{a.name}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{`Up to ${a.maxCm} cm`}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, up to ${ch.maxCm} cm` : "Pick an area"}</p>
    </div>
  );
});
InkdeskAreaRow.displayName = "InkdeskAreaRow";

export { InkdeskAreaRow };
