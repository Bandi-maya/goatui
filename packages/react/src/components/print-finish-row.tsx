"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PrintFinish {
  id: string;
  /** Finish name, for example Matt. */
  name: string;
  /** Sheen from 1 (flat) to 3 (very glossy), set by the shop. */
  sheen: 1 | 2 | 3;
  /** Note, for example Soft look, fewer fingerprints. */
  note?: string;
  /** Extra fee per print. Zero reads Included. */
  fee?: number;
}

export interface PrintFinishRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Paper finishes on offer. */
  finishes: PrintFinish[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected finish id. */
  selected?: string;
  /** Initial selected finish id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the finish id when the choice changes. */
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

/** A paper finish row. A radio group of finishes with a three dot sheen scale (Sheen 2 of 3 in words), a note and the extra fee. Selected in words with a mark, arrow keys move the choice. Finishes and fees are props. */
const PrintFinishRow = React.forwardRef<HTMLDivElement, PrintFinishRowProps>(({ finishes, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(finishes.map((f) => f.id), selected, defaultSelected, onSelectedChange);
  const ch = finishes.find((f) => f.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Paper finish" className="flex flex-col gap-2">
        {finishes.map((f, i) => { const on = f.id === cur; return (
          <button key={f.id} type="button" role="radio" aria-checked={on} data-id={f.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(f.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{f.name}<span aria-hidden className="ml-2 inline-flex gap-0.5 align-middle">{[1, 2, 3].map((n) => <span key={n} className={cn("h-2 w-2 rounded-full border-2 border-foreground", n <= f.sheen && "bg-foreground")} />)}</span></span><span className="block break-words text-xs text-muted-foreground">Sheen {f.sheen} of 3{f.note ? `, ${f.note}` : ""}{f.fee ? `, +${money(f.fee, currency)} each` : ", included"}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, sheen ${ch.sheen} of 3` : "Pick a finish"}</p>
    </div>
  );
});
PrintFinishRow.displayName = "PrintFinishRow";

export { PrintFinishRow };
