"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MentorOfficeHoursSlotRowProps extends Base {
  /** Mentor name. */
  mentor: string;
  /** Slot time text, for example "Tue 4:00 pm". */
  time: string;
  booked: boolean;
  onBook?: () => void;
}

/** Mentor office hours slot row. The button says Book or the row says Booked. */
export const MentorOfficeHoursSlotRow = React.forwardRef<HTMLDivElement, MentorOfficeHoursSlotRowProps>(({ mentor, time, booked, onBook, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? mentor}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{time}</p>
      </div>
      {booked ? <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-success/15">Booked</span> : <button type="button" onClick={onBook} aria-label={`Book ${mentor} at ${time}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Book</button>}
    </div>
  );
});
MentorOfficeHoursSlotRow.displayName = "MentorOfficeHoursSlotRow";
