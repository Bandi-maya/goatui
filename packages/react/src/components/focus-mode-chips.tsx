"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FocusModeChipsProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  modes: readonly string[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (mode: string | null) => void;
  legend?: string;
}

/** A row of focus mode chips, a radio group where you can also turn the mode off by choosing the chosen one again. The chosen chip is filled with a tick, and a line says Focus: Work or Focus is off. */
const FocusModeChips = React.forwardRef<HTMLFieldSetElement, FocusModeChipsProps>(({ modes, value, defaultValue = null, onValueChange, legend = "Focus", className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string | null>(defaultValue), cur = value === undefined ? inner : value;
  const pick = (m: string) => { const n = cur === m ? null : m; setInner(n); onValueChange?.(n); };
  return (
    <fieldset ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <legend className="sr-only">{legend}</legend>
      <div className="flex flex-wrap gap-2" role="group" aria-label={legend}>
        {modes.map((m) => <button key={m} type="button" aria-pressed={cur === m} onClick={() => pick(m)} className={cn("flex min-h-10 items-center gap-1.5 rounded-md border-2 border-foreground px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", cur === m ? "bg-foreground text-background" : "text-foreground")}>{cur === m && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{m}</button>)}
      </div>
      <p className="mt-1.5 text-xs text-muted-foreground" aria-live="polite">{cur ? `Focus: ${cur}` : "Focus is off"}</p>
    </fieldset>
  );
});
FocusModeChips.displayName = "FocusModeChips";

export { FocusModeChips };
