"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface DeliveryDay { id: string; /** Weekday text such as "Tue". */ day: string; /** Date text such as "Dec 3". */ date: string; slots: { id: string; label: string; unavailable?: boolean }[] }
export interface DeliverySlotPickerProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  days: DeliveryDay[];
  /** Selected day id. */
  dayId: string | null;
  /** Selected slot id. */
  slotId: string | null;
  onChange: (dayId: string, slotId: string | null) => void;
}

/** Pick a delivery day, then a time slot. Changing the day clears the slot. */
export const DeliverySlotPicker = React.forwardRef<HTMLDivElement, DeliverySlotPickerProps>(({ days, dayId, slotId, onChange, className, label, ...props }, ref) => {
  const day = days.find((d) => d.id === dayId);
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-md gap-3", className)} {...props}>
      <div role="radiogroup" aria-label={label ?? "Delivery day"} className="flex gap-2 overflow-x-auto p-0.5">
        {days.map((d, i) => {
          const on = d.id === dayId;
          return <button key={d.id} type="button" role="radio" aria-checked={on} tabIndex={on || (dayId === null && i === 0) ? 0 : -1} onClick={() => onChange(d.id, d.id === dayId ? slotId : null)} onKeyDown={(e) => { const dd = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!dd) return; e.preventDefault(); const n = days[(i + dd + days.length) % days.length]; onChange(n.id, null); (e.currentTarget.parentElement?.children[(i + dd + days.length) % days.length] as HTMLElement | undefined)?.focus(); }} className={cn("box-border grid h-14 w-16 shrink-0 appearance-none place-content-center justify-items-center rounded-xl border p-0 text-center transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-transparent text-foreground hover:bg-muted")}><span className="text-[11px] font-medium opacity-80">{d.day}</span><span className="text-sm font-semibold">{d.date}</span></button>;
        })}
      </div>
      {day && (
        <div role="group" aria-label={`Time slots for ${day.day} ${day.date}`} className="flex flex-wrap gap-2">
          {day.slots.map((s) => {
            const on = s.id === slotId;
            return <button key={s.id} type="button" aria-pressed={on} disabled={s.unavailable} onClick={() => onChange(day.id, s.id)} className={cn("box-border h-8 appearance-none rounded-md border px-3 text-xs font-semibold transition-transform active:scale-95 disabled:line-through disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", on ? "border-primary bg-primary/10 text-foreground" : "border-border bg-transparent text-foreground hover:bg-muted")}>{s.label}</button>;
          })}
        </div>
      )}
    </div>
  );
});
DeliverySlotPicker.displayName = "DeliverySlotPicker";
