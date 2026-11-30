"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RoomOption {
  id: string;
  name: string;
  /** Guests it sleeps. */
  sleeps: number;
  /** Price per night for the room. */
  price: number;
  /** Bed text, for example Double bed or Bunk bed. */
  beds: string;
  /** Rooms left. Zero reads Sold out. */
  left: number;
}

export interface HostelRoomTypeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Private rooms and bunk rooms on offer. */
  rooms: RoomOption[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected room id. */
  selected?: string;
  /** Initial selected room id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the room id when the choice changes. */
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

/** A private room and bunk row. A radio group of rooms with name, sleeps and beds, price a night and rooms left in words (3 left, Only 1 left, Sold out). Sold out rooms are disabled and skipped by the arrow keys. Selected in words with a mark. */
const HostelRoomTypeRow = React.forwardRef<HTMLDivElement, HostelRoomTypeRowProps>(({ rooms, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = rooms.filter((r) => r.left > 0);
  const { cur, pick, onKey } = useRadio(open.map((r) => r.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Room type" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {rooms.map((r) => {
        const out = r.left <= 0;
        const on = !out && r.id === cur;
        const i = open.indexOf(r);
        return (
          <button key={r.id} type="button" role="radio" aria-checked={on} aria-disabled={out} disabled={out} data-id={r.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(r.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : out ? "border-dashed border-border" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{r.name}, {money(r.price, currency)} a night</span><span className="block text-xs text-muted-foreground">Sleeps {r.sleeps}, {r.beds}</span><span className="block text-xs font-semibold text-foreground">{out ? "Sold out" : r.left === 1 ? "Only 1 left" : `${r.left} left`}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
HostelRoomTypeRow.displayName = "HostelRoomTypeRow";

export { HostelRoomTypeRow };
