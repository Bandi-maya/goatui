"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TrackFormat {
  id: string;
  /** Format name, for example GPX. */
  name: string;
  /** Note, for example Works with most bike computers. */
  note?: string;
}

export interface TourTrackerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Route file formats on offer. */
  formats: TrackFormat[];
  /** Controlled selected format id. */
  selected?: string;
  /** Initial selected format id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the format id when the choice changes. */
  onSelectedChange?: (id: string) => void;
  /** Called with the format id when Get route file is pressed. */
  onGetFile?: (id: string) => void;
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

/** A tracker and GPS file row. A radio group of route file formats with notes, and a Get route file button that names the chosen format. The button is disabled until a format is chosen. The file itself is the parent's, the handler gets the format id. */
const TourTrackerRow = React.forwardRef<HTMLDivElement, TourTrackerRowProps>(({ formats, selected, defaultSelected, onSelectedChange, onGetFile, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(formats.map((f) => f.id), selected, defaultSelected, onSelectedChange);
  const chosen = formats.find((f) => f.id === cur);
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      <div role="radiogroup" aria-label="Route file format" className="flex flex-col gap-2">
        {formats.map((f, i) => {
          const on = f.id === cur;
          return (
            <button key={f.id} type="button" role="radio" aria-checked={on} data-id={f.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(f.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
              <span><span className="block text-sm font-semibold text-foreground">{f.name}</span>{f.note && <span className="block break-words text-xs text-muted-foreground">{f.note}</span>}</span>
              {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
            </button>
          );
        })}
      </div>
      <button type="button" disabled={!chosen} onClick={() => chosen && onGetFile?.(chosen.id)} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 self-start">{chosen ? `Get route file, ${chosen.name}` : "Choose a format"}</button>
    </div>
  );
});
TourTrackerRow.displayName = "TourTrackerRow";

export { TourTrackerRow };
