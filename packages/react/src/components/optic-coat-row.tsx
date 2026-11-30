"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OpticCoating {
  id: string;
  /** Coating name, for example Anti glare. */
  name: string;
  /** Note, for example Fewer reflections. */
  note?: string;
  /** Extra fee. Zero reads Included. */
  fee: number;
}

export interface OpticCoatRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Coatings on offer. */
  coatings: OpticCoating[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled ids of the chosen coatings. */
  chosen?: string[];
  /** Initial ids of the chosen coatings when uncontrolled. */
  defaultChosen?: string[];
  /** Called with the ids of the chosen coatings when one changes. */
  onChosenChange?: (ids: string[]) => void;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A lens coating row. Each coating is a toggle button with a note, a fee (or Included) and a box with a tick when chosen. A line counts the coatings chosen and the extra total. Controlled or uncontrolled. Coatings and fees are props. */
const OpticCoatRow = React.forwardRef<HTMLDivElement, OpticCoatRowProps>(({ coatings, currency = "$", chosen, defaultChosen = [], onChosenChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultChosen);
  const cur = chosen ?? inner;
  const flip = (id: string) => { const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (chosen === undefined) setInner(next); onChosenChange?.(next); };
  const picked = coatings.filter((c) => cur.includes(c.id));
  const extra = picked.reduce((s, c) => s + c.fee, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {coatings.map((c) => { const on = cur.includes(c.id); return (
          <li key={c.id}>
            <button type="button" aria-pressed={on} onClick={() => flip(c.id)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
              <span className="min-w-0"><span className="block break-words text-sm font-semibold text-foreground">{c.name}</span>{c.note && <span className="block text-xs text-muted-foreground">{c.note}</span>}</span>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-foreground">{c.fee > 0 ? `+${money(c.fee, currency)}` : "Included"}<span aria-hidden className={cn("flex h-4 w-4 items-center justify-center rounded-sm border-2", on ? "border-primary" : "border-foreground")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span></span>
            </button>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{picked.length === 0 ? "No coating chosen" : `${plural(picked.length, "coating")}, ${money(extra, currency)} extra`}</p>
    </div>
  );
});
OpticCoatRow.displayName = "OpticCoatRow";

export { OpticCoatRow };
