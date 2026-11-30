"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PrepProgressRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Interview or stage name. */
  label: string;
  done: number;
  total: number;
  /** Time left text, for example 2 days to go. */
  due?: string;
  /** The next unfinished item. */
  next?: string;
  onContinue?: () => void;
}

/** A preparation checklist progress row. The label and due text, one segment per checklist item (filled when done), a count in words, and the next item with a Continue button. At all done it says Ready and drops the button. */
const PrepProgressRow = React.forwardRef<HTMLDivElement, PrepProgressRowProps>(({ label, done, total, due, next, onContinue, className, ...props }, ref) => {
  const ready = done >= total;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{label}</p>{due && <p className="text-xs text-muted-foreground">{due}</p>}</div>
      <div role="progressbar" aria-label={`${label} preparation`} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} className="mt-2 flex gap-1">{Array.from({ length: total }, (_, i) => <span key={i} aria-hidden className={cn("h-2.5 flex-1 rounded-sm border-2 border-foreground", i < done ? "bg-foreground" : "border-dashed")} />)}</div>
      <div className="mt-2 flex items-center gap-2"><p className="min-w-0 flex-1 text-xs text-foreground"><span className="font-semibold tabular-nums">{ready ? "Ready" : `${done} of ${total} done`}</span>{!ready && next ? `. Next: ${next}` : ""}</p>{!ready && onContinue && <button type="button" onClick={onContinue} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Continue</button>}</div>
    </div>
  );
});
PrepProgressRow.displayName = "PrepProgressRow";

export { PrepProgressRow };
