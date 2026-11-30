"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ConsultationEventRowProps extends Base {
  event: string;
  /** Date and time text. */
  when: string;
  /** Venue text. */
  venue?: string;
}

/** Consultation event row. */
export const ConsultationEventRow = React.forwardRef<HTMLDivElement, ConsultationEventRowProps>(({ event, when, venue, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? event}</p>
        {venue && <p className="m-0 break-words text-xs text-muted-foreground">{venue}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", "bg-muted")}>{when}</span>
    </div>
  );
});
ConsultationEventRow.displayName = "ConsultationEventRow";
