"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ServingsSegmentsProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  /** Choices, for example 1 to 8. */
  options?: readonly number[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (servings: number) => void;
  /** Servings the recipe was written for, marked with a dot. */
  original?: number;
  legend?: string;
}

/** A servings chooser as a row of number buttons, not a plus and minus stepper. The chosen number is filled, the recipe's own servings carry a dot and a line explains it, and a line says Serves N. It is a radio group with arrow key support. */
const ServingsSegments = React.forwardRef<HTMLFieldSetElement, ServingsSegmentsProps>(({ options = [1, 2, 3, 4, 5, 6, 8], value, defaultValue, onValueChange, original, legend = "Servings", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), cur = value ?? inner, name = React.useId();
  return (
    <fieldset ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <legend className="px-1 text-sm font-semibold text-foreground">{legend}</legend>
      <div className="flex gap-1">
        {options.map((n) => (
          <label key={n} className="min-w-0 flex-1">
            <input type="radio" name={name} checked={cur === n} onChange={() => { setInner(n); onValueChange?.(n); }} className="peer sr-only" />
            <span className="flex min-h-12 cursor-pointer flex-col items-center justify-center rounded-md border-2 border-border text-base font-semibold tabular-nums text-foreground hover:border-foreground peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{n}{original === n && <><span aria-hidden className="mt-0.5 h-1 w-1 rounded-full bg-current" /><span className="sr-only"> original</span></>}</span>
          </label>
        ))}
      </div>
      {original !== undefined && <p className="mt-2 text-xs text-muted-foreground">Dot marks the recipe's own servings.</p>}
      <p className="mt-1 text-xs text-muted-foreground" aria-live="polite">{cur ? `Serves ${cur}.${original !== undefined && cur !== original ? ` Amounts scaled from ${original}.` : ""}` : "Pick how many you are cooking for."}</p>
    </fieldset>
  );
});
ServingsSegments.displayName = "ServingsSegments";

export { ServingsSegments };
