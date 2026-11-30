"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MissedDoseNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Medicine name and strength text. */
  medicine: string;
  /** When the dose was planned, for example 8:00 am today. */
  missedAt: string;
  /** Controlled acknowledged state. */
  acknowledged?: boolean;
  /** Initial acknowledged state when uncontrolled. */
  defaultAcknowledged?: boolean;
  /** Called when the state changes. */
  onAcknowledgedChange?: (acknowledged: boolean) => void;
}

/** A missed dose note row. The medicine and the time it was missed with a dashed mark, a fixed line that sends the person to the pharmacist or leaflet instead of giving advice, and a Got it button that turns the note into Noted. Controlled or uncontrolled. */
const MissedDoseNoteRow = React.forwardRef<HTMLDivElement, MissedDoseNoteRowProps>(({ medicine, missedAt, acknowledged, defaultAcknowledged = false, onAcknowledgedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultAcknowledged);
  const done = acknowledged ?? inner;
  const flip = () => { const n = !done; if (acknowledged === undefined) setInner(n); onAcknowledgedChange?.(n); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 transition-colors duration-150 ease-out", done ? "border-border" : "border-dashed border-foreground", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="break-words text-sm font-semibold text-foreground">{medicine}</p>
        <p role="status" className={cn("inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", done ? "border-border bg-muted text-foreground" : "border-dashed border-foreground text-foreground")}>{done && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{done ? "Noted" : `Missed at ${missedAt}`}</p>
      </div>
      <p className="mt-1.5 text-xs text-foreground">Do not double up on your own. Ask your pharmacist or read the leaflet about a missed dose.</p>
      <button type="button" aria-pressed={done} onClick={flip} className="mt-2 min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{done ? "Noted, undo" : "Got it"}</button>
    </div>
  );
});
MissedDoseNoteRow.displayName = "MissedDoseNoteRow";

export { MissedDoseNoteRow };
