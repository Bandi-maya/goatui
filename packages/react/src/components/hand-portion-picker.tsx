"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HandPortion { id: string; label: string; hint: string }

export interface HandPortionPickerProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  options?: readonly HandPortion[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

const OPTIONS: readonly HandPortion[] = [
  { id: "thumb", label: "Thumb", hint: "About 1 tablespoon. Oils, nut butter." },
  { id: "palm", label: "Palm", hint: "About 100 g. Meat, fish, tofu." },
  { id: "fist", label: "Fist", hint: "About 1 cup. Rice, pasta, fruit." },
  { id: "cupped", label: "Cupped hand", hint: "About 30 g. Nuts, dry snacks." },
];
const SIZE = ["h-3 w-5 rounded-full", "h-8 w-7 rounded-md", "h-9 w-9 rounded-full", "h-6 w-9 rounded-b-full rounded-t-[2px]"];

/** A portion size picker that uses your own hand as the measure. Four choices in a radio group, each drawn at a relative size, the chosen one filled, and the hint for it written underneath. */
const HandPortionPicker = React.forwardRef<HTMLFieldSetElement, HandPortionPickerProps>(({ options = OPTIONS, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), cur = value ?? inner, name = React.useId(), chosen = options.find((o) => o.id === cur);
  return (
    <fieldset ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <legend className="px-1 text-sm font-semibold text-foreground">Portion size</legend>
      <div className="grid grid-cols-4 gap-1.5">
        {options.map((o, i) => (
          <label key={o.id}>
            <input type="radio" name={name} className="peer sr-only" checked={cur === o.id} onChange={() => { setInner(o.id); onValueChange?.(o.id); }} aria-label={`${o.label}, ${o.hint}`} />
            <span className="flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border-2 border-border px-1 text-xs font-semibold text-foreground hover:border-foreground peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background"><span aria-hidden className={cn("border-2 border-current", SIZE[i % SIZE.length])} />{o.label}</span>
          </label>
        ))}
      </div>
      <p aria-live="polite" className="mt-2 min-h-5 text-sm text-foreground">{chosen ? chosen.hint : "Pick the part of your hand that matches the serving."}</p>
    </fieldset>
  );
});
HandPortionPicker.displayName = "HandPortionPicker";

export { HandPortionPicker };
