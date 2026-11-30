"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchShapeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Controlled shape id: round, square, oval, cat or aviator. */
  selected?: string;
  /** Initial shape id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the shape id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

const SHAPES = [
  { id: "round", name: "Round", d: "M31 12a11 8.5 0 1 0-22 0a11 8.5 0 1 0 22 0Z" },
  { id: "square", name: "Square", d: "M11 4h18a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z" },
  { id: "oval", name: "Oval", d: "M6 12a14 8 0 1 0 28 0a14 8 0 1 0-28 0Z" },
  { id: "cat", name: "Cat", d: "M7 18Q7 6 17 6L33 3Q34 14 27 19Q16 23 7 18Z" },
  { id: "aviator", name: "Aviator", d: "M8 5H32Q33 16 25 20Q14 23 8 5Z" },
];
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

/** A frame shape row. A radio group of five lens outlines (Round, Square, Oval, Cat, Aviator), each with its name in words and a tick when selected, arrow keys move among them. A line says the shape chosen or Pick a frame shape. Controlled or uncontrolled, nothing is cut. */
const LensbenchShapeRow = React.forwardRef<HTMLDivElement, LensbenchShapeRowProps>(({ selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(SHAPES.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  const ch = SHAPES.find((s) => s.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Frame shape" className="grid grid-cols-5 gap-1">
        {SHAPES.map((s, i) => { const on = s.id === cur; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} data-id={s.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 flex-col items-center gap-1 rounded-md border-2 bg-card p-2 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
            <svg aria-hidden viewBox="0 0 40 24" className="h-6 w-10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d={s.d} /></svg>
            <span className="inline-flex items-center gap-1">{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{s.name}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name} shape` : "Pick a frame shape"}</p>
    </div>
  );
});
LensbenchShapeRow.displayName = "LensbenchShapeRow";

export { LensbenchShapeRow };
