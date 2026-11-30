"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShowtimeFormat {
  id: string;
  label: string;
  /** Extra price over the base ticket. Zero or omitted reads as no extra. */
  extra?: number;
  /** Short note, for example Reserved seating. */
  note?: string;
}

export interface ShowtimeFormatRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Showtime text, for example 19:30. */
  time: string;
  /** Formats on offer at this time. */
  formats: ShowtimeFormat[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected format id. */
  selected?: string;
  /** Initial selected format id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the format id when the choice changes. */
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
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A showtime format row. The time, then a radio group of formats (2D, 3D, large screen) with the extra price in words and a note. Selected in words with a mark, arrow keys move the choice. Prices are props. */
const ShowtimeFormatRow = React.forwardRef<HTMLDivElement, ShowtimeFormatRowProps>(({ time, formats, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(formats.map((f) => f.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <p className="mb-1 text-sm font-semibold text-foreground">{time}</p>
      <div role="radiogroup" aria-label={`Format for ${time}`} className="flex flex-col gap-2">
        {formats.map((f, i) => {
          const on = f.id === cur;
          return (
            <button key={f.id} type="button" role="radio" aria-checked={on} data-id={f.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(f.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
              <span><span className="block text-sm font-semibold text-foreground">{f.label}</span><span className="block text-xs text-muted-foreground">{f.extra ? `+${money(f.extra, currency)}` : "No extra"}{f.note ? `, ${f.note}` : ""}</span></span>
              {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
});
ShowtimeFormatRow.displayName = "ShowtimeFormatRow";

export { ShowtimeFormatRow };
