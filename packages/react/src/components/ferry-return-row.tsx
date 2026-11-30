"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FerryReturnOption {
  id: string;
  /** Date text. */
  date: string;
  /** Departure time text. */
  departs: string;
  /** Extra fare. Zero reads Included. */
  fare: number;
}

export interface FerryReturnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Return sailings on offer. */
  options: FerryReturnOption[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled picked id, or "one-way". */
  selected?: string;
  /** Initial picked id, or "one-way". Defaults to one-way. */
  defaultSelected?: string;
  /** Called with the picked id, or "one-way". */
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

/** A return sailing row. A One way choice first, then each return sailing with its date, time and extra fare. Arrow keys move the choice, the pick is written out (One way, or Return 21 Oct, 16:30, $48.00). Dates and fares are props. */
const FerryReturnRow = React.forwardRef<HTMLDivElement, FerryReturnRowProps>(({ options, currency = "$", selected, defaultSelected = "one-way", onSelectedChange, className, ...props }, ref) => {
  const ids = ["one-way", ...options.map((o) => o.id)];
  const { cur, pick, onKey } = useRadio(ids, selected, defaultSelected, onSelectedChange);
  const ch = options.find((o) => o.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Return sailing" className="flex flex-col gap-2">
        {ids.map((id, i) => { const on = id === cur; const o = options.find((x) => x.id === id); return (
          <button key={id} type="button" role="radio" aria-checked={on} data-id={id} tabIndex={on ? 0 : -1} onClick={() => pick(id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{o ? `${o.date}, ${o.departs}` : "One way"}</span><span className="block text-xs text-muted-foreground">{o ? (o.fare === 0 ? "Included" : `+${money(o.fare, currency)}`) : "No return sailing"}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `Return ${ch.date}, ${ch.departs}${ch.fare > 0 ? `, ${money(ch.fare, currency)}` : ""}` : "One way"}</p>
    </div>
  );
});
FerryReturnRow.displayName = "FerryReturnRow";

export { FerryReturnRow };
