"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeClub {
  id: string;
  /** Club, for example 7 iron. */
  name: string;
  /** Hire fee for the session. Zero reads Included. */
  fee: number;
}

export interface RangeHireRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Clubs on offer. */
  clubs: RangeClub[];
  /** Hand options, for example Right and Left. */
  hands: string[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled ids of the clubs hired. */
  hired?: string[];
  /** Initial ids of the clubs hired when uncontrolled. */
  defaultHired?: string[];
  /** Called with the ids of the clubs hired when one changes. */
  onHiredChange?: (ids: string[]) => void;
  /** Controlled hand. */
  hand?: string;
  /** Initial hand when uncontrolled. */
  defaultHand?: string;
  /** Called with the hand when it changes. */
  onHandChange?: (hand: string) => void;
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
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A club hire row. A hand choice (a radio group such as Right or Left handed) and each club as a toggle with its fee and a box with a tick when hired. A line writes the count, the hand and the total (3 clubs, left handed, $9.00). Controlled or uncontrolled. Clubs and fees are props. */
const RangeHireRow = React.forwardRef<HTMLDivElement, RangeHireRowProps>(({ clubs, hands, currency = "$", hired, defaultHired = [], onHiredChange, hand, defaultHand, onHandChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultHired);
  const cur = hired ?? inner;
  const flip = (id: string) => { const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (hired === undefined) setInner(next); onHiredChange?.(next); };
  const H = useRadio(hands, hand, defaultHand ?? hands[0], onHandChange);
  const got = clubs.filter((c) => cur.includes(c.id));
  const total = got.reduce((s, c) => s + c.fee, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Hand" className="mb-2 flex flex-wrap gap-2">
        {hands.map((h, i) => { const on = h === H.cur; return (
          <button key={h} type="button" role="radio" aria-checked={on} data-id={h} tabIndex={on ? 0 : -1} onClick={() => H.pick(h)} onKeyDown={(e) => H.onKey(e, i)} className={cn("inline-flex min-h-10 items-center gap-1 rounded-md border-2 px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{h} handed</button>); })}
      </div>
      <ul className="flex flex-col gap-2">
        {clubs.map((c) => { const on = cur.includes(c.id); return (
          <li key={c.id}>
            <button type="button" aria-pressed={on} onClick={() => flip(c.id)} className={cn("flex min-h-10 w-full items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
              <span className="text-sm font-semibold text-foreground">{c.name}</span>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-foreground">{c.fee > 0 ? money(c.fee, currency) : "Included"}<span aria-hidden className={cn("flex h-4 w-4 items-center justify-center rounded-sm border-2", on ? "border-primary" : "border-foreground")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span></span>
            </button>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{got.length === 0 ? "No clubs hired" : `${plural(got.length, "club")}, ${(H.cur ?? "").toLowerCase()} handed, ${money(total, currency)}`}</p>
    </div>
  );
});
RangeHireRow.displayName = "RangeHireRow";

export { RangeHireRow };
