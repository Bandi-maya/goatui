"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RecordingSessionSlotRowProps extends Base {
  /** Session time text, for example "Thu 4 pm to 6 pm". */
  when: string;
  /** True when someone holds the slot. */
  booked: boolean;
  /** Who holds it. */
  bookedBy?: string;
  onBook?: () => void;
}

/** Recording session slot. Says Open or Booked by a name. */
export const RecordingSessionSlotRow = React.forwardRef<HTMLDivElement, RecordingSessionSlotRowProps>(({ when, booked, bookedBy, onBook, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{label ?? when}</p>
        <p className="m-0 break-words text-xs text-muted-foreground">{booked ? (bookedBy ? `Booked by ${bookedBy}` : "Booked") : "Open"}</p>
      </div>
      {onBook && !booked && <button type="button" onClick={onBook} aria-label={`Book ${when}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Book</button>}
    </div>
  );
});
RecordingSessionSlotRow.displayName = "RecordingSessionSlotRow";
