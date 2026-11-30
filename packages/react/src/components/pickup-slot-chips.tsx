"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";


/* Roving radio helper: arrow keys move the choice and focus. */
function useRadioKeys<T extends string>(ids: T[], value: T | null, onChange: (v: T) => void, disabled: (id: T) => boolean = () => false) {
  const refs = React.useRef<(HTMLElement | null)[]>([]);
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    for (let step = 1; step <= ids.length; step++) {
      const j = (i + d * step + ids.length * step) % ids.length;
      if (!disabled(ids[j])) { onChange(ids[j]); refs.current[j]?.focus(); return; }
    }
  };
  const tab = (i: number) => (value === ids[i] || (value === null && ids.findIndex((x) => !disabled(x)) === i) ? 0 : -1);
  return { refs, onKeyDown, tab };
}
export interface PickupSlot { id: string; /** Text such as "9 AM to 12 PM". */ time: string; full?: boolean }

export interface PickupSlotChipsProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  /** Day text such as "Tue, Dec 8". */
  day: string;
  slots: PickupSlot[];
  value: string | null;
  onValueChange: (id: string) => void;
}

/** Pickup window chips for one day. Full slots are disabled. */
export const PickupSlotChips = React.forwardRef<HTMLDivElement, PickupSlotChipsProps>(({ day, slots, value, onValueChange, className, label, ...props }, ref) => {
  const k = useRadioKeys(slots.map((s) => s.id), value, onValueChange, (id) => !!slots.find((s) => s.id === id)?.full);
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      <span className="text-xs font-semibold text-muted-foreground">{day}</span>
      <div role="radiogroup" aria-label={label ?? `Pickup time on ${day}`} className="flex flex-wrap gap-1.5">
        {slots.map((s, i) => <button key={s.id} ref={(el) => { k.refs.current[i] = el; }} type="button" role="radio" aria-checked={value === s.id} disabled={s.full} tabIndex={k.tab(i)} aria-label={s.full ? `${s.time}, full` : s.time} onClick={() => onValueChange(s.id)} onKeyDown={(e) => k.onKeyDown(e, i)} className={cn("h-8 appearance-none rounded-full border px-3 text-xs font-medium tabular-nums transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:line-through disabled:opacity-40 motion-reduce:active:scale-100", value === s.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-transparent text-foreground hover:bg-muted")}>{s.time}</button>)}
      </div>
    </div>
  );
});
PickupSlotChips.displayName = "PickupSlotChips";
