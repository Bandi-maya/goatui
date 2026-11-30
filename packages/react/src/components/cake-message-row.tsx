"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CakeMessageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  value?: string;
  defaultValue?: string;
  onTextChange?: (text: string) => void;
  /** Most characters allowed. */
  maxLength?: number;
}

/** A custom message on the cake row. A text field with a label, a live count (12 of 30 characters), a plain preview of how it will read on the cake, and a warning in words once the limit is reached. */
const CakeMessageRow = React.forwardRef<HTMLDivElement, CakeMessageRowProps>(({ value, defaultValue = "", onTextChange, maxLength = 30, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const text = value ?? inner;
  const id = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <label htmlFor={id} className="text-sm font-semibold text-foreground">Message on the cake</label>
      <input id={id} type="text" value={text} maxLength={maxLength} onChange={(e) => { if (value === undefined) setInner(e.target.value); onTextChange?.(e.target.value); }} placeholder="Happy birthday Sam" className="mt-1.5 h-10 w-full rounded-md border-2 border-foreground bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <p aria-live="polite" className="mt-1 text-xs tabular-nums text-muted-foreground">{text.length} of {maxLength} characters{text.length >= maxLength ? ". Limit reached" : ""}</p>
      <div className="mt-2 rounded-md border-2 border-dashed border-border px-3 py-3 text-center"><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Preview</p><p className="mt-0.5 min-h-6 text-lg font-semibold italic text-foreground">{text || "Nothing written"}</p></div>
    </div>
  );
});
CakeMessageRow.displayName = "CakeMessageRow";

export { CakeMessageRow };
