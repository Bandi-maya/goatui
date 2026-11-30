"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface MeetingSlot {
  id: string;
  /** Display time, such as "4:10 PM". */
  time: string;
  /** Taken by another family. */
  booked?: boolean;
}
export interface MeetingSlotPickerProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  teacher: string;
  /** Date text. */
  date: string;
  slots: MeetingSlot[];
  value: string | null;
  onValueChange: (id: string) => void;
  /** Minutes per slot, shown in the caption. */
  duration?: number;
}

/** Parent-teacher meeting slots. Booked slots are disabled and say so. Arrow keys move between free slots. */
export const MeetingSlotPicker = React.forwardRef<HTMLDivElement, MeetingSlotPickerProps>(({ teacher, date, slots, value, onValueChange, duration = 10, className, label, ...props }, ref) => (
  <div ref={ref} role="radiogroup" aria-label={label ?? `Meeting slots with ${teacher}, ${date}`} className={cn("box-border grid w-full max-w-sm gap-2 rounded-xl border border-border bg-card p-4", className)} {...props}>
    <div className="grid gap-0.5"><span className="text-sm font-semibold text-foreground">{teacher}</span><span className="text-xs text-muted-foreground">{date}, {duration} minutes each</span></div>
    <div className="grid grid-cols-3 gap-1.5">
      {slots.map((s) => {
        const on = value === s.id;
        return (
          <button key={s.id} type="button" role="radio" aria-checked={on} disabled={s.booked} onClick={() => onValueChange(s.id)} className={cn("appearance-none rounded-lg border px-2 py-1.5 text-xs font-medium tabular-nums transition-[background-color,transform] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none motion-reduce:active:scale-100", on ? "border-primary bg-primary text-primary-foreground" : s.booked ? "border-border bg-muted text-muted-foreground line-through" : "border-border bg-card text-foreground hover:bg-muted")}>
            {s.time}{s.booked && <span className="sr-only"> (booked)</span>}
          </button>
        );
      })}
    </div>
  </div>
));
MeetingSlotPicker.displayName = "MeetingSlotPicker";
