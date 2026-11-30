"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface EndOfWeekShowcaseRowProps extends Base {
  /** Showcase title. */
  showcase: string;
  /** Date and time text. */
  when: string;
  onAddToCalendar?: () => void;
}

/** End of week showcase row with an Add to calendar button. */
export const EndOfWeekShowcaseRow = React.forwardRef<HTMLDivElement, EndOfWeekShowcaseRowProps>(({ showcase, when, onAddToCalendar, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? showcase}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{when}</p>
      </div>
      {onAddToCalendar && <button type="button" onClick={onAddToCalendar} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add to calendar</button>}
    </div>
  );
});
EndOfWeekShowcaseRow.displayName = "EndOfWeekShowcaseRow";
