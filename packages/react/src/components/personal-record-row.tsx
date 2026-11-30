"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PersonalRecordRowProps extends React.HTMLAttributes<HTMLDivElement> {
  lift: string;
  value: number;
  unit?: string;
  /** The record it beat. */
  previous?: number;
  /** When it was set, as text. */
  date: string;
  /** Marks a record set in the current session. */
  isNew?: boolean;
}

/** A personal record line. A badge with a star and the letters PR leads the row, the gain over the old record is written as a plus number and the date is shown. New records add the word New. */
const PersonalRecordRow = React.forwardRef<HTMLDivElement, PersonalRecordRowProps>(({ lift, value, unit = "kg", previous, date, isNew = false, className, ...props }, ref) => {
  const gain = previous === undefined ? undefined : Math.round((value - previous) * 100) / 100;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border bg-card px-3 py-2", isNew ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <span aria-hidden className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-md bg-foreground text-background"><svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor"><path d="M10 1.8l2.4 5 5.4.7-4 3.8 1 5.4L10 14l-4.8 2.7 1-5.4-4-3.8 5.4-.7z" /></svg><span className="text-[10px] font-bold leading-none">PR</span></span>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{lift}{isNew && <span className="ml-2 rounded-md border border-foreground px-1.5 py-0.5 text-xs">New</span>}</p><p className="text-xs text-muted-foreground">{date}{previous !== undefined ? `, was ${previous} ${unit}` : ""}</p></div>
      <div className="text-right"><p className="text-base font-semibold tabular-nums text-foreground">{value} <span className="text-xs font-normal text-muted-foreground">{unit}</span></p>{gain !== undefined && <p className="text-xs font-semibold tabular-nums text-foreground">{gain >= 0 ? "+" : ""}{gain} {unit}</p>}</div>
    </div>
  );
});
PersonalRecordRow.displayName = "PersonalRecordRow";

export { PersonalRecordRow };
