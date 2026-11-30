"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DamageState = "none" | "minor" | "review";

export interface DamageCheckReturnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item returned, for example Kayak 4. */
  item: string;
  /** Result of the return check, set by staff. */
  state: DamageState;
  /** Staff note. */
  note?: string;
  /** Called when Add note is pressed. */
  onAddNote?: () => void;
}

const DMG: Record<DamageState, { word: string; frame: string }> = {
  none: { word: "No damage noted", frame: "border-success" },
  minor: { word: "Minor damage noted", frame: "border-warning" },
  review: { word: "Needs staff review", frame: "border-destructive" },
};

/** A damage check return row. Item, the check result in words (No damage noted, Minor damage noted, Needs staff review) with a frame from the success, warning and destructive tokens, an optional staff note and an Add note button. The result comes from staff. */
const DamageCheckReturnRow = React.forwardRef<HTMLDivElement, DamageCheckReturnRowProps>(({ item, state, note, onAddNote, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", DMG[state].frame, className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "none" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{DMG[state].word}</p>{note && <p className="text-xs text-muted-foreground">{note}</p>}</div>
    {onAddNote && <button type="button" onClick={onAddNote} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Add note</button>}
  </div>
));
DamageCheckReturnRow.displayName = "DamageCheckReturnRow";

export { DamageCheckReturnRow };
