"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WalkTransfer {
  id: string;
  /** Option name, for example Minibus from the station. */
  name: string;
  /** Time and place text. */
  detail?: string;
  /** Fee. Zero reads No fee. */
  fee: number;
}

export interface WalkMeetingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Meeting point text. */
  meeting: string;
  /** Meeting time text. */
  time: string;
  /** Ways to get to the start. */
  transfers: WalkTransfer[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected transfer id. */
  selected?: string;
  /** Initial selected transfer id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the transfer id when the choice changes. */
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

/** A meeting point and transfer row. The meeting point and time at the top, then a radio group of ways to get there with detail and fee in words. Selected in words with a mark, arrow keys move the choice. Points, times and fees are props. */
const WalkMeetingRow = React.forwardRef<HTMLDivElement, WalkMeetingRowProps>(({ meeting, time, transfers, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(transfers.map((t) => t.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <p className="mb-1 break-words text-sm font-semibold text-foreground">Meet at {meeting}, {time}</p>
      <div role="radiogroup" aria-label="Getting to the start" className="flex flex-col gap-2">
        {transfers.map((t, i) => { const on = t.id === cur; return (
          <button key={t.id} type="button" role="radio" aria-checked={on} data-id={t.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(t.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{t.name}</span><span className="block break-words text-xs text-muted-foreground">{t.fee === 0 ? "No fee" : money(t.fee, currency)}{t.detail ? `, ${t.detail}` : ""}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
    </div>
  );
});
WalkMeetingRow.displayName = "WalkMeetingRow";

export { WalkMeetingRow };
