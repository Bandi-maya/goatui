"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IngredientPantryRowProps extends Omit<React.HTMLAttributes<HTMLLabelElement>, "onChange" | "defaultValue" | "defaultChecked"> {
  name: string;
  /** For example 200 g. */
  amount: string;
  /** Already at home. */
  inPantry?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

/** An ingredient line with a native checkbox and a badge that says In pantry with a tick or Need to buy with a plus. A checked line is struck through. */
const IngredientPantryRow = React.forwardRef<HTMLLabelElement, IngredientPantryRowProps>(({ name, amount, inPantry = false, checked, defaultChecked = false, onCheckedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultChecked), on = checked ?? inner;
  return (
    <label ref={ref} className={cn("flex min-h-12 w-full max-w-md cursor-pointer items-center gap-3 rounded-md border border-border bg-card px-3 py-2 hover:bg-muted", className)} {...props}>
      <input type="checkbox" checked={on} onChange={() => { setInner(!on); onCheckedChange?.(!on); }} className="peer sr-only" />
      <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-background peer-checked:bg-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{on && <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
      <span className={cn("min-w-0 flex-1 text-sm", on ? "text-muted-foreground line-through" : "text-foreground")}><span className="font-semibold">{name}</span><span className="ml-2 text-muted-foreground">{amount}</span></span>
      <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-semibold", inPantry ? "border-foreground bg-foreground text-background" : "border-border text-foreground")}>
        <svg viewBox="0 0 20 20" aria-hidden className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{inPantry ? <path d="M4 10.5l4 4 8-9" /> : <path d="M10 4v12M4 10h12" />}</svg>
        {inPantry ? "In pantry" : "Need to buy"}
      </span>
    </label>
  );
});
IngredientPantryRow.displayName = "IngredientPantryRow";

export { IngredientPantryRow };
