"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface HandbookAcknowledgementRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  document?: string;
  version?: string;
  acknowledged?: boolean;
  onAcknowledge?: () => void;
}

/** Handbook acknowledgement row: a parent handbook with its version and a button to mark it as read. */
export const HandbookAcknowledgementRow = React.forwardRef<HTMLDivElement, HandbookAcknowledgementRowProps>(function HandbookAcknowledgementRow(
  { className, document = "Parent handbook", version = "Version 3, September", acknowledged = false, onAcknowledge, ...props }, ref
) {
  const [done, setDone] = React.useState(acknowledged);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{document}</p>
        <p className="break-words text-xs text-muted-foreground">{version}</p>
      </div>
      <button type="button" aria-pressed={done} disabled={done} onClick={() => { setDone(true); onAcknowledge?.(); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", done ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{done ? "Acknowledged" : "Acknowledge"}</button>
    </div>
  );
});
