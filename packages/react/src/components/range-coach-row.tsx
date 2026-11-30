"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeCoachNote {
  id: string;
  /** Date as written. */
  date: string;
  /** Coach as written. */
  coach: string;
  /** The note, as the coach wrote it. */
  text: string;
}

export interface RangeCoachRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Coach notes, newest first. */
  notes: RangeCoachNote[];
  /** Controlled state of the earlier notes. */
  expanded?: boolean;
  /** Initial state of the earlier notes when uncontrolled. */
  defaultExpanded?: boolean;
  /** Called with the new state of the earlier notes. */
  onExpandedChange?: (open: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A coach notes row. The newest note with its date and coach, and a toggle that shows or hides the earlier notes (Show 2 earlier notes, Hide earlier notes) with aria-expanded. The notes are the coach's own words in props and are not changed or judged. Controlled or uncontrolled. */
const RangeCoachRow = React.forwardRef<HTMLDivElement, RangeCoachRowProps>(({ notes, expanded, defaultExpanded = false, onExpandedChange, className, ...props }, ref) => {
  const [open, flip] = useSwitch(expanded, defaultExpanded, onExpandedChange);
  const [first, ...rest] = notes;
  const note = (n: RangeCoachNote) => (<li key={n.id} className="rounded-md border border-border p-2"><p className="text-xs text-muted-foreground">{n.date}, {n.coach}</p><p className="break-words text-sm text-foreground">{n.text}</p></li>);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      {first ? <ul className="flex flex-col gap-2">{note(first)}{open && rest.map(note)}</ul> : <p className="text-sm text-muted-foreground">No notes yet</p>}
      {rest.length > 0 && <button type="button" aria-expanded={open} onClick={flip} className="mt-2 min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{open ? "Hide earlier notes" : `Show ${plural(rest.length, "earlier note")}`}</button>}
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{plural(notes.length, "note")}</p>
    </div>
  );
});
RangeCoachRow.displayName = "RangeCoachRow";

export { RangeCoachRow };
