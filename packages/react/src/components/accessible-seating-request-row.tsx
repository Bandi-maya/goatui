"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SeatingNeed { id: string; label: string }
export interface AccessibleSeatingRequestRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  needs?: SeatingNeed[];
  value: string[];
  onValueChange: (value: string[]) => void;
  note?: string;
  onNoteChange?: (note: string) => void;
}

const DEFAULT_NEEDS: SeatingNeed[] = [{ id: "wheelchair", label: "Wheelchair space" }, { id: "companion", label: "Companion seat" }, { id: "aisle", label: "Aisle access" }, { id: "hearing", label: "Hearing loop" }];

/** Accessible seating request: pick needs with checkboxes and add a note. */
export const AccessibleSeatingRequestRow = React.forwardRef<HTMLFieldSetElement, AccessibleSeatingRequestRowProps>(({ needs = DEFAULT_NEEDS, value, onValueChange, note, onNoteChange, className, label, ...props }, ref) => {
  const toggle = (id: string) => onValueChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);
  return (
    <fieldset ref={ref} className={cn("m-0 box-border grid w-full max-w-md gap-2 rounded-xl border border-border bg-card p-3", className)} {...(props as React.FieldsetHTMLAttributes<HTMLFieldSetElement>)}>
      <legend className="px-1 text-sm font-semibold text-foreground">{label ?? "Accessible seating"}</legend>
      <div className="grid grid-cols-2 gap-2">{needs.map((n) => <label key={n.id} className="box-border flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-border px-2 text-xs font-medium text-foreground has-[:checked]:border-primary has-[:checked]:bg-primary/10"><input type="checkbox" checked={value.includes(n.id)} onChange={() => toggle(n.id)} className="m-0 h-4 w-4 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />{n.label}</label>)}</div>
      {onNoteChange && <textarea aria-label="Note for the venue" value={note ?? ""} onChange={(e) => onNoteChange(e.target.value)} rows={2} placeholder="Anything else the venue should know" className="box-border w-full resize-none rounded-lg border border-border bg-background p-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
    </fieldset>
  );
});
AccessibleSeatingRequestRow.displayName = "AccessibleSeatingRequestRow";
