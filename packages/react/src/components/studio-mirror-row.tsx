"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type StudioSide = "north" | "east" | "south" | "west";

export interface StudioMirrorRoom {
  id: string;
  /** Room as written. */
  name: string;
  /** Walls with mirrors. */
  mirrors: StudioSide[];
  /** Dancers the room holds. */
  capacity: number;
  /** True when the room is free for the slot. */
  free: boolean;
}

export interface StudioMirrorRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rooms on offer. */
  rooms: StudioMirrorRoom[];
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
const WALL: Record<StudioSide, string> = { north: "M3 3h34", south: "M3 25h34", west: "M3 3v22", east: "M37 3v22" };

/** A mirror room row. A radio group of rooms, each with a plan sketch where the mirrored walls are drawn as thick lines, the walls named in words and the capacity. Taken rooms say Booked and are disabled and dashed. Selected in words with a mark, arrow keys move the choice among free rooms. Rooms are props, nothing is booked. */
const StudioMirrorRow = React.forwardRef<HTMLDivElement, StudioMirrorRowProps>(({ rooms, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = rooms.filter((r) => r.free);
  const { cur, pick, onKey } = useRadio(open.map((r) => r.id), selected, defaultSelected, onSelectedChange);
  const ch = rooms.find((r) => r.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Room" className="flex flex-col gap-2">
        {rooms.map((r) => { const oi = open.findIndex((o) => o.id === r.id); const on = r.id === cur && r.free; return (
          <button key={r.id} type="button" role="radio" aria-checked={on} aria-disabled={!r.free} disabled={!r.free} data-id={r.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(r.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", !r.free ? "border-dashed border-border" : on ? "border-primary" : "border-border")}>
            <span className="flex min-w-0 items-center gap-3"><svg aria-hidden viewBox="0 0 40 28" className="h-8 w-12 shrink-0 text-foreground" fill="none" stroke="currentColor"><rect x="3" y="3" width="34" height="22" strokeWidth="1" strokeDasharray="2 2" />{r.mirrors.map((m) => <path key={m} d={WALL[m]} strokeWidth="4" strokeLinecap="round" />)}</svg><span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{r.name}</span><span className="block text-xs text-muted-foreground">Mirrors: {r.mirrors.length ? r.mirrors.join(", ") : "none"}, up to {r.capacity}</span></span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!r.free ? "Booked" : on ? "Selected" : "Free"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, up to ${ch.capacity}` : "Pick a room"}</p>
    </div>
  );
});
StudioMirrorRow.displayName = "StudioMirrorRow";

export { StudioMirrorRow };
