"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InstrumentCareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Care task, for example Change strings. */
  task: string;
  /** Which instrument. */
  instrument: string;
  /** Days until due. Zero is due today and negative is overdue. Supplied by the parent. */
  dueIn: number;
  /** Last done text. */
  lastDone: string;
  /** Called when Mark done is pressed. */
  onDone?: () => void;
}

/** An instrument maintenance row. The task, instrument and when it was last done, a status in words (Overdue by 3 days, Due today, Due in 12 days) with a solid, dashed or plain frame, and a Mark done button. The parent passes the days. */
const InstrumentCareRow = React.forwardRef<HTMLDivElement, InstrumentCareRowProps>(({ task, instrument, dueIn, lastDone, onDone, className, ...props }, ref) => {
  const late = dueIn < 0, today = dueIn === 0;
  const word = late ? `Overdue by ${-dueIn} ${-dueIn === 1 ? "day" : "days"}` : today ? "Due today" : `Due in ${dueIn} ${dueIn === 1 ? "day" : "days"}`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", late ? "border-foreground" : today ? "border-dashed border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-[9rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{task}</p>
        <p className="text-xs text-muted-foreground">{instrument}, last done {lastDone}</p>
        <p role="status" className={cn("mt-1 inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", late ? "border-foreground bg-foreground text-background" : today ? "border-dashed border-foreground text-foreground" : "border-border bg-muted text-foreground")}>{late && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3l8 14H2zM10 8v4M10 14.5v.5" /></svg>}{word}</p>
      </div>
      <button type="button" onClick={onDone} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Mark done</button>
    </div>
  );
});
InstrumentCareRow.displayName = "InstrumentCareRow";

export { InstrumentCareRow };
