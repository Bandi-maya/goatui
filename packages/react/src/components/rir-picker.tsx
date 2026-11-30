"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RirPickerProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  /** Reps left in the tank, 0 to 4. */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (rir: number) => void;
}

const OPTIONS = [{ v: 0, label: "0", note: "Nothing left" }, { v: 1, label: "1", note: "One more, maybe" }, { v: 2, label: "2", note: "Two more" }, { v: 3, label: "3", note: "Three or more" }, { v: 4, label: "4+", note: "Easy" }];

/** A reps in reserve picker. Five choices in a radio group with arrow keys, the chosen one filled, and the plain meaning of the chosen number written underneath. */
const RirPicker = React.forwardRef<HTMLFieldSetElement, RirPickerProps>(({ value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<number | null>(defaultValue), cur = value === undefined ? inner : value, name = React.useId();
  const note = OPTIONS.find((o) => o.v === cur)?.note;
  return (
    <fieldset ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <legend className="px-1 text-sm font-semibold text-foreground">Reps in reserve</legend>
      <div className="flex gap-1.5">
        {OPTIONS.map((o) => (
          <label key={o.v} className="flex-1">
            <input type="radio" name={name} className="peer sr-only" checked={cur === o.v} onChange={() => { setInner(o.v); onValueChange?.(o.v); }} aria-label={`${o.label} reps left, ${o.note}`} />
            <span className="flex min-h-11 cursor-pointer items-center justify-center rounded-md border-2 border-border text-base font-semibold tabular-nums text-foreground peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{o.label}</span>
          </label>
        ))}
      </div>
      <p aria-live="polite" className="mt-2 min-h-5 text-sm text-muted-foreground">{note ?? "How many more could you have done?"}</p>
    </fieldset>
  );
});
RirPicker.displayName = "RirPicker";

export { RirPicker };
