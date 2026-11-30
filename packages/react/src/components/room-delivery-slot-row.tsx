"use client";

import * as React from "react";
import { cn } from "../lib/utils";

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

export interface RoomDeliverySlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Day text, for example Sat 20 Sep. */
  day: string;
  /** Window text, for example 09:00 to 13:00. */
  window: string;
  /** Rooms the delivery can go to. */
  rooms: string[];
  /** Controlled room. */
  room?: string;
  /** Initial room when uncontrolled. */
  defaultRoom?: string;
  /** Called with the room when the choice changes. */
  onRoomChange?: (room: string) => void;
  /** Whether the slot is full. */
  full?: boolean;
}

/** A delivery slot with room of choice row. Day and window, a radio group of rooms, and the result in words (Delivery to Living room, Choose a room, Full). Arrow keys move the room. */
const RoomDeliverySlotRow = React.forwardRef<HTMLDivElement, RoomDeliverySlotRowProps>(({ day, window: win, rooms, room, defaultRoom, onRoomChange, full = false, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(rooms, room, defaultRoom, onRoomChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", !full && cur ? "border-primary" : "border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{day}, {win}</p>
      <div role="radiogroup" aria-label="Room" className="mt-1.5 flex flex-wrap gap-1.5">
        {rooms.map((r, i) => {
          const on = !full && r === cur;
          return <button key={r} type="button" role="radio" aria-checked={on} disabled={full} data-id={r} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(r)} onKeyDown={(e) => onKey(e, i)} className={cn("inline-flex min-h-10 items-center gap-1 rounded-md border-2 px-3 text-xs transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary font-semibold text-foreground" : "border-border text-muted-foreground")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{r}</button>;
        })}
      </div>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{full ? "Full" : cur ? `Delivery to ${cur}` : "Choose a room"}</p>
    </div>
  );
});
RoomDeliverySlotRow.displayName = "RoomDeliverySlotRow";

export { RoomDeliverySlotRow };
